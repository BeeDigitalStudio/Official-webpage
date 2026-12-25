import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/**
 * Editorial portfolio card for concept studies and future client case studies.
 */
export function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col border border-[#F4F1E8]/10 bg-[#0B0B09] transition-colors duration-400 hover:border-[#E2B144]/40"
    >
      {/* Image preview */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#020202] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E2B144]"
        aria-label={`View ${project.title} ${project.conceptLabel.toLowerCase()}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          width="800"
          height="600"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#020202]/70 via-[#020202]/10 to-transparent opacity-80 transition-opacity duration-400 group-hover:opacity-55"
        />

        {/* Concept badge — strictly transparent, never disguised as client work */}
        {project.isConcept && (
          <span className="absolute top-4 left-4 border border-[#E2B144]/45 bg-[#020202]/82 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#E2B144] backdrop-blur-sm">
            {project.conceptLabel}
          </span>
        )}

        <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-[#F4F1E8]/20 bg-[#020202]/75 text-[#F4F1E8] backdrop-blur-sm transition-all duration-300 group-hover:border-[#1F9A54] group-hover:bg-[#1F9A54]">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-[#A6A298]">
          <span className="text-[#1F9A54]">{project.industry}</span>
          <span>{project.location}</span>
        </div>

        <h3 className="mt-3 font-[var(--font-display)] text-2xl font-medium tracking-[-0.02em] text-[#F4F1E8]">
          {project.title}
        </h3>

        <p className="mt-3 text-[0.92rem] leading-[1.68] text-[#A6A298]">
          {project.shortDescription}
        </p>

        {/* Tech tags & View button */}
        <div className="mt-6 flex flex-1 flex-col justify-end gap-5 pt-5 border-t border-[#F4F1E8]/10">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-[#020202]/80 px-2.5 py-1 text-[0.68rem] font-medium text-[#F4F1E8]/75 border border-[#F4F1E8]/10"
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#F4F1E8] transition-colors hover:text-[#E2B144] cursor-pointer"
          >
            <span>View Project</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
