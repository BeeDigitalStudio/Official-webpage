import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { portfolioCategories, projects } from '../data/projects';

export function Portfolio({ onStartSimilar }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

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
            eyebrow="Selected Concepts"
            title="Good work speaks for itself."
            description="A curated showcase of studio concept studies created for fictional KSA and UAE brands to demonstrate BEE's design standard, technical discipline, and sector range."
          />

          {/* Subtle category filter tabs */}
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
        </div>

        {/* Transparency note */}
        <div className="mt-8 inline-flex items-center gap-3 border-l-2 border-[#E2B144] pl-4 text-xs leading-relaxed text-[#A6A298]">
          All previews below are clearly labeled <strong className="font-semibold text-[#F4F1E8]">concept studies</strong> featuring fictional brands—no fabricated clients or third-party claims.
        </div>

        {/* 2-column editorial grid */}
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
      </div>

      {/* Case study modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={onStartSimilar}
      />
    </section>
  );
}
