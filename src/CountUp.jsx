import React, { useEffect, useRef, useState } from 'react';

/* Number count-up: scroll kore section e puro poure ashle tokhon shuru */
const CountUp = ({ value, suffix }) => {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const run = () => {
        const start = performance.now();
        const dur = 1600;
        const tick = (t) => {
          const p = Math.min(Math.max((t - start) / dur, 0), 1);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      };
      // Splash (logo page) cholle, ta shesh howar por counting shuru
      if (document.body.classList.contains('cg-splash-on')) {
        window.addEventListener('cg:splash-done', run, { once: true });
      } else {
        run();
      }
    }, { threshold: 1, rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n.toLocaleString('en-US')}{suffix}</span>;
};

export default CountUp;
