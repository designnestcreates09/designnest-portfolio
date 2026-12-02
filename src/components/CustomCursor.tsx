import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [interactive, setInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    setEnabled(true);

    const onMove = (event: MouseEvent) => {
      setVisible(true);
      setPos({ x: event.clientX, y: event.clientY });
      const target = event.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, textarea, [role="tab"], [role="button"]'),
      );
      setInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden lg:block rounded-full border transition-[width,height,border-color,opacity] duration-150 ease-out"
      style={{
        width: interactive ? '36px' : '20px',
        height: interactive ? '36px' : '20px',
        borderColor: interactive ? '#FF5722' : 'rgba(255, 255, 255, 0.45)',
        transform: `translate3d(${pos.x - (interactive ? 18 : 10)}px, ${pos.y - (interactive ? 18 : 10)}px, 0)`,
      }}
    />
  );
};
