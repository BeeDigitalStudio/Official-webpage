import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { ProcessStep } from '../components/ProcessStep';
import { processSteps } from '../data/process';

export function Process() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 78%', 'end 62%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-label="Our process"
      className="relative bg-[#020202] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="05"
          eyebrow="Our Process"
          title="From first idea to final experience."
          description="A transparent, four-stage workflow engineered to keep strategy aligned, decisions clear, and launch execution smooth."
        />

        {/* Connected timeline */}
        <div className="relative mt-16 lg:mt-20">
          {/* Desktop horizontal baseline & scroll progress rule */}
          <div
            aria-hidden="true"
            className="absolute top-[15px] right-0 left-0 hidden h-px bg-[#F4F1E8]/14 lg:block"
          />
          <motion.div
            aria-hidden="true"
            className="absolute top-[15px] right-0 left-0 hidden h-[2px] origin-left bg-gradient-to-r from-[#1F9A54] via-[#E2B144] to-[#1F9A54] lg:block"
            style={{ scaleX: smoothProgress }}
          />

          {/* Mobile/Tablet vertical baseline & scroll progress rule */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[15px] w-px bg-[#F4F1E8]/14 lg:hidden"
          />
          <motion.div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[15px] w-[2px] origin-top bg-gradient-to-b from-[#1F9A54] via-[#E2B144] to-[#1F9A54] lg:hidden"
            style={{ scaleY: smoothProgress }}
          />

          <div className="grid gap-12 lg:grid-cols-4 lg:gap-10">
            {processSteps.map((step, index) => (
              <ProcessStep key={step.number} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
