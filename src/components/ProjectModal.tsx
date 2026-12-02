import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (subject: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquire,
}) => {
  const [viewMode, setViewMode] = useState<'photo' | 'specimen'>('photo');

  useEffect(() => {
    setViewMode('photo');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-4xl border border-white/15 bg-[#111111] text-white max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-white/12 bg-[#111111]/95 backdrop-blur-md px-6 py-4">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
                <span className="text-[#FF5722]">{project.index}</span>
                <span className="mx-2">·</span>
                <span>{project.category}</span>
                <span className="mx-2">·</span>
                <span>{project.year}</span>
              </div>

              <div className="flex items-center gap-3">
                {/* Switch between Editorial Photo and Layout Specimen */}
                <div
                  role="tablist"
                  aria-label="Case study visual view"
                  className="flex items-center border border-white/15 bg-[#080808] p-0.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'photo'}
                    onClick={() => setViewMode('photo')}
                    className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                      viewMode === 'photo'
                        ? 'bg-[#FF5722] text-white font-bold'
                        : 'text-[#A0A0A0] hover:text-white'
                    }`}
                  >
                    Photography
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'specimen'}
                    onClick={() => setViewMode('specimen')}
                    className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                      viewMode === 'specimen'
                        ? 'bg-[#FF5722] text-white font-bold'
                        : 'text-[#A0A0A0] hover:text-white'
                    }`}
                  >
                    Layout Specimen
                  </button>
                </div>

                <button
                  type="button"
                  aria-label="Close case study details"
                  onClick={onClose}
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white hover:border-[#FF5722] hover:bg-[#FF5722] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="h-64 sm:h-88 w-full border-b border-white/12">
              <ProjectArtwork
                type={project.artworkType}
                imageSrc={project.imageSrc}
                imageAlt={project.imageAlt}
                preferInteractive={viewMode === 'specimen'}
              />
            </div>

            <div className="p-6 sm:p-10 space-y-8">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#A0A0A0]">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/12 pt-8">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5722] mb-2">
                    Creative Direction
                  </h4>
                  <p className="text-sm leading-relaxed text-[#A0A0A0]">
                    {project.creativeDirection}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2E8DC] mb-2">
                    Included Deliverables
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#A0A0A0]">
                    {project.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2.5">
                        <span aria-hidden="true" className="h-1 w-1 bg-[#FF5722]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-white/12 pt-8">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white mb-3">
                  Key Case Study Highlights
                </h4>
                <div className="space-y-2.5">
                  {project.keyHighlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="border border-white/10 bg-[#080808] px-4 py-3 text-sm text-[#F2E8DC]"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-white/10 bg-[#080808] p-5">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#666666]">
                  Portfolio Context
                </div>
                <p className="mt-2 text-sm text-[#A0A0A0]">{project.outcomeNote}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onInquire(`Similar to: ${project.title}`);
                  }}
                  className="bg-[#FF5722] px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white hover:bg-[#e54b19] transition-colors cursor-pointer"
                >
                  Request Similar Design
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-white/20 px-5 py-3 font-mono text-xs uppercase tracking-widest text-[#A0A0A0] hover:border-white hover:text-white transition-colors cursor-pointer"
                >
                  Close Case Study
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
