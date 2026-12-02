import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
  deliveredVia: 'resend-email' | 'server-inbox';
}

const recentInquiries: ContactInquiry[] = [];
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxRequests = 10;
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= maxRequests) {
    return false;
  }

  entry.count += 1;
  return true;
}

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    const rawName = typeof body.name === 'string' ? body.name.trim() : '';
    const rawEmail = typeof body.email === 'string' ? body.email.trim() : '';
    const rawSubject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

    const fieldErrors: Record<string, string> = {};

    if (rawName.length < 2 || rawName.length > 120) {
      fieldErrors.name = 'Please enter your name (2 to 120 characters).';
    }
    if (!EMAIL_PATTERN.test(rawEmail) || rawEmail.length > 200) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (rawSubject.length < 2 || rawSubject.length > 160) {
      fieldErrors.subject = 'Please enter a subject (2 to 160 characters).';
    }
    if (rawMessage.length < 10 || rawMessage.length > 4000) {
      fieldErrors.message = 'Please enter a message (at least 10 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted form fields.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `INQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const contactFromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

    let deliveredVia: 'resend-email' | 'server-inbox' = 'server-inbox';

    if (resendApiKey && contactToEmail) {
      try {
        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: contactFromEmail,
            to: [contactToEmail],
            reply_to: rawEmail,
            subject: `[Portfolio] ${rawSubject}`,
            text: `Reference: ${referenceId}\nFrom: ${rawName} <${rawEmail}>\nSubmitted: ${submittedAt}\n\n${rawMessage}`,
          }),
        });

        if (!emailResponse.ok) {
          res.status(502).json({
            ok: false,
            error: 'Email delivery service returned an error. Please try again shortly.',
          });
          return;
        }
        deliveredVia = 'resend-email';
      } catch {
        res.status(502).json({
          ok: false,
          error: 'Unable to reach the email delivery service right now.',
        });
        return;
      }
    }

    const inquiry: ContactInquiry = {
      id: referenceId,
      name: rawName,
      email: rawEmail,
      subject: rawSubject,
      message: rawMessage,
      submittedAt,
      deliveredVia,
    };

    recentInquiries.unshift(inquiry);
    if (recentInquiries.length > 100) {
      recentInquiries.pop();
    }

    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt,
      deliveredVia,
      message:
        deliveredVia === 'resend-email'
          ? 'Your message has been delivered via email.'
          : 'Your message was validated and recorded by the portfolio server.',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
