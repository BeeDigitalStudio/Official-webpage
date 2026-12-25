import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, MapPin, Layers } from 'lucide-react';
import { Button } from './Button';

/**
 * Accessible modal displaying full details for a selected portfolio concept project.
 */
export function ProjectModal({ project, onClose, onStartSimilar }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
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
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#020202]/85 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#F4F1E8]/14 bg-[#0B0B09] shadow-2xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="sticky top-4 float-right mr-4 z-10 flex h-10 w-10 items-center justify-center border border-[#F4F1E8]/22 bg-[#020202]/90 text-[#F4F1E8] backdrop-blur-sm transition-colors hover:border-[#E2B144] hover:text-[#E2B144] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Hero image */}
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#020202]">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Case study content */}
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                {project.isConcept && (
                  <span className="border border-[#E2B144]/45 bg-[#E2B144]/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#E2B144]">
                    {project.conceptLabel} · Fictional Brand
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A6A298]">
                  <Layers className="h-3.5 w-3.5 text-[#1F9A54]" aria-hidden="true" />
                  {project.industry}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A6A298]">
                  <MapPin className="h-3.5 w-3.5 text-[#E2B144]" aria-hidden="true" />
                  {project.location}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 font-[var(--font-display)] text-3xl font-medium tracking-[-0.025em] text-[#F4F1E8] sm:text-4xl"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-[1rem] leading-[1.75] text-[#A6A298]">
                {project.fullDescription}
              </p>

              <div className="mt-8 grid gap-8 border-t border-[#F4F1E8]/10 pt-8 md:grid-cols-2">
                <div>
                  <h4 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#E2B144]">
                    Objectives
                  </h4>
                  <ul className="mt-4 space-y-3 text-sm leading-[1.65] text-[#F4F1E8]/85">
                    {project.objectives.map((obj) => (
                      <li key={obj} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#1F9A54]" aria-hidden="true" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#E2B144]">
                    Deliverables
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#F4F1E8]/85">
                    {project.deliverables.map((del) => (
                      <li
                        key={del}
                        className="border-b border-[#F4F1E8]/10 pb-2 text-[#A6A298]"
                      >
                        {del}
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#1F9A54]">
                    Technologies & Craft
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#F4F1E8]/12 bg-[#020202] px-2.5 py-1 text-[0.7rem] font-medium text-[#F4F1E8]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-3 border-t border-[#F4F1E8]/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#A6A298]">
                  This is a self-initiated studio concept created to demonstrate BEE&apos;s design and engineering standard.
                </p>
                <Button
                  variant="primary"
                  onClick={() => {
                    onClose();
                    onStartSimilar(project.category);
                  }}
                >
                  Start a similar project
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
