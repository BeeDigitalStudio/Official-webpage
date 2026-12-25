import React from 'react';
import { motion } from 'framer-motion';

/**
 * Controlled editorial scroll-reveal wrapper.
 * Automatically respects global <MotionConfig reducedMotion="user">.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  duration = 0.65,
  as = 'div',
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
