import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  projectFilterCategories,
  projects,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectModal } from './ProjectModal';

interface ProjectsProps {
  onSelectProjectInquiry: (subject: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProjectInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.filterTags.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <section id="work" className="bg-[#080808] py-20 sm:py-28 lg:py-32 border-b border-white/12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5722] mb-3">
              02 · Case Studies &amp; Digital Assets
            </p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.03em] leading-none text-white"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4.25rem)' }}
            >
              SELECTED WORKS
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies by discipline"
            className="flex flex-wrap items-center gap-1.5 border border-white/12 bg-[#111111] p-1.5"
          >
            {projectFilterCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#FF5722] text-white font-bold'
                      : 'text-[#A0A0A0] hover:text-white hover:bg-[#1A1A1A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {visibleProjects.map((project, index) => {
            const isFirstRowWide = index % 4 === 0;
            const isSecondRowWide = index % 4 === 3;
            const colSpan =
              visibleProjects.length === 1
                ? 'lg:col-span-12'
                : isFirstRowWide || isSecondRowWide
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5';
            const frameHeight =
              isFirstRowWide || isSecondRowWide ? 'h-72 sm:h-96' : 'h-72 sm:h-[360px]';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`${colSpan} group flex flex-col border border-white/12 bg-[#111111] transition-colors duration-200 hover:border-white/30`}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="text-left flex flex-col h-full cursor-pointer focus-visible:outline-none"
                >
                  <div className={`relative w-full overflow-hidden border-b border-white/12 ${frameHeight}`}>
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <ProjectArtwork
                        type={project.artworkType}
                        imageSrc={project.imageSrc}
                        imageAlt={project.imageAlt}
                        compact={colSpan === 'lg:col-span-5'}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                        <span>
                          <span className="text-[#FF5722]">{project.index}</span>
                          <span className="mx-2">·</span>
                          {project.category}
                        </span>
                        <span className="text-[#666666]">{project.year}</span>
                      </div>

                      <div className="mt-4 flex items-start justify-between gap-4">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1">
                          {project.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-white transition-all duration-200 group-hover:border-[#FF5722] group-hover:bg-[#FF5722]"
                        >
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A0A0A0]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                      <p className="font-mono text-[11px] text-[#666666]">
                        {project.deliverables.join(' · ')}
                      </p>
                      <span className="font-mono text-xs uppercase tracking-widest text-[#F2E8DC] group-hover:text-[#FF5722] transition-colors whitespace-nowrap shrink-0">
                        View Case Study
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquire={onSelectProjectInquiry}
      />
    </section>
  );
};
