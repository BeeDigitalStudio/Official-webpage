import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { Reveal } from '../components/Reveal';
import { Button } from '../components/Button';
import { portfolioCategories, projects } from '../data/projects';

export function Portfolio({ onStartSimilar }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const hasProjects = projects.length > 0;

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter(
      (project) =>
        project.category === activeCategory || project.tags.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <section
      id="work"
      aria-label="Featured work"
      className="relative bg-[#020202] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Selected Work"
            title="Good work speaks for itself."
            description={
              hasProjects
                ? "A curated selection of projects demonstrating BEE's design standard, technical discipline, and sector range."
                : 'Our public portfolio showcase is currently being curated. Real client work will be published here as projects launch.'
            }
          />

          {/* Show category filters only when projects exist */}
          {hasProjects && (
            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="flex flex-wrap gap-2 lg:pb-1"
            >
              {portfolioCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#020202]'
                        : 'border border-[#F4F1E8]/14 text-[#A6A298] hover:border-[#E2B144]/50 hover:text-[#F4F1E8]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolioFilterPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 bg-[#E2B144]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {hasProjects ? (
          <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <Reveal
            delay={0.1}
            className="honeycomb-bg mt-14 flex flex-col items-center justify-center border border-[#E2B144]/18 bg-[#0B0B09] px-6 py-20 text-center sm:px-12 md:py-24"
          >
            <span className="inline-flex items-center gap-2.5 border border-[#E2B144]/35 bg-[#020202]/80 px-4 py-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-[#E2B144]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F9A54]" aria-hidden="true" />
              Coming Soon
            </span>

            <h3 className="mt-6 font-[var(--font-display)] text-2xl font-medium uppercase tracking-[-0.02em] text-[#F4F1E8] sm:text-3xl">
              New case studies in progress.
            </h3>

            <p className="mt-4 max-w-lg text-[0.95rem] leading-[1.72] text-[#A6A298]">
              We only showcase real, approved work. While our upcoming releases are prepared for
              publication, reach out to discuss your project directly.
            </p>

            <div className="mt-8">
              <Button href="#contact" variant="primary">
                Start a project
              </Button>
            </div>
          </Reveal>
        )}
      </div>

      {/* Case study modal */}
      {hasProjects && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onStartSimilar={onStartSimilar}
        />
      )}
    </section>
  );
}
