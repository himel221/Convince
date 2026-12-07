import { useEffect } from 'react';

/*
 * Scroll korle `.cg-reveal` element gulo smooth vabe dekhay (is-visible class add kore).
 * `deps` change hole (jemon product filter) notun element gulo abar observe kore.
 */
export default function useReveal(deps = []) {
  useEffect(() => {
    const items = document.querySelectorAll('.cg-reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
