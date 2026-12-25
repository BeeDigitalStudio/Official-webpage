import { useEffect, useState } from 'react';

/**
 * Observes page sections to highlight the currently visible navigation link.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const handleIntersect = (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible[0]?.target?.id) {
        setActiveId(visible[0].target.id);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-28% 0px -52% 0px',
      threshold: [0.1, 0.25, 0.5, 0.75],
    });

    elements.forEach((el) => observer.observe(el));

    const handleScrollTop = () => {
      if (window.scrollY < 160) {
        setActiveId(sectionIds[0] || 'home');
      }
    };
    window.addEventListener('scroll', handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, [sectionIds]);

  return activeId;
}
