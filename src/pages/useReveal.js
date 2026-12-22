import { useEffect } from 'react';

/*
 * Scroll korle content smooth vabe dekhay (corporate / professional animation).
 *
 * 1. `.cg-reveal` element gulo screen e ashle `is-visible` class pay (CSS animation chole).
 * 2. `.rv-page` page e (Convince Group + company site) je section er bhitorer block e
 *    `.cg-reveal` nei, segulo nijei `data-rv` pay -> kono content animation chara hothat dekhay na.
 *    Pashapashi block gulo ekta-r por ekta ashe (--cg-delay).
 * 3. Element screen er ~10% bhitore dhukle tobei animation shuru hoy, jate jei section e
 *    scroll kore jachho, tokhon-i oita animate hoy (ager theke na).
 *
 * `deps` change hole (jemon product filter) notun element gulo abar observe kore.
 */
const SKIP = '.hs, .co-stack, .cr, .cr-list, .pd-modal, .hm-glance__grid';

// Section er bhitorer block gulo (wrap er child, ba section er shorashori child)
const blocksOf = (section) => {
  const out = [];
  [...section.children].forEach((child) => {
    if (child.matches('.cg-wrap, .aps-wrap')) out.push(...child.children);
    else out.push(child);
  });
  return out;
};

function autoTag() {
  document.querySelectorAll('.rv-page section').forEach((section) => {
    if (section.matches(SKIP) || section.closest(SKIP)) return;
    let n = 0;
    blocksOf(section).forEach((el) => {
      if (
        el.matches('.cg-reveal, [data-rv], script, style')
        || el.querySelector('.cg-reveal')
        || el.matches(SKIP)
        || el.querySelector(SKIP)
      ) return;
      el.setAttribute('data-rv', '');
      if (!el.style.getPropertyValue('--cg-delay')) el.style.setProperty('--cg-delay', `${Math.min(n, 5) * 0.08}s`);
      n += 1;
    });
  });
}

export default function useReveal(deps = []) {
  useEffect(() => {
    autoTag();
    const items = document.querySelectorAll('.cg-reveal:not(.is-visible), [data-rv]:not(.is-visible)');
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
      // Niche theke 10% bhitore ashle (screen e thik moto dekha gele) animation shuru
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
