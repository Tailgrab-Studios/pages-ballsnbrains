import { useEffect } from 'react';

interface ScrollAnimationOptions {
  rootMargin?: string;
  threshold?: number;
}

export const useScrollAnimation = (options: ScrollAnimationOptions = {}) => {
  const { rootMargin = '0px 0px -20% 0px', threshold = 0.3 } = options;

  useEffect(() => {
    const sections = document.querySelectorAll('.container__animation');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.item__animation');

            items.forEach((item, index) => {
              const htmlItem = item as HTMLElement;
              htmlItem.style.transform = 'translateX(0)';
              htmlItem.style.opacity = '1';
              const duration = Math.max(0.3, 1 - index * 0.1);
              htmlItem.style.transition = `transform ${duration}s ease-in-out ${
                index * 0.3
              }s, opacity ${duration}s ease-in-out ${index * 0.3}s`;
            });

            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin,
        threshold,
      }
    );

    // Initialize animation state
    sections.forEach((section) => {
      const items = section.querySelectorAll('.item__animation');
      items.forEach((item) => {
        const htmlItem = item as HTMLElement;
        htmlItem.style.transform = 'translateX(20px)';
        htmlItem.style.opacity = '0';
      });

      observer.observe(section);
    });

    // Cleanup
    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, [rootMargin, threshold]);
};