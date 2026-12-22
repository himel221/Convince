// CompanyRail.jsx - "Under Our Umbrella": 4 company horizontal scroll (dekkolegacy.com er moto)
// Boro screen e section ta atke thake (sticky), niche scroll korle company gulo dan theke bame shore ashe:
//   [chobi][lekha] [chobi][lekha] ...
// Choto screen / kom animation chaile: shadharon list (ek-er niche ek).
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANIES } from '../company/companiesData.js';
import './company-rail.css';

const IMG = (name) => `${process.env.PUBLIC_URL}/images/${encodeURI(name)}`;

const QUERY = '(min-width: 1025px) and (min-height: 500px)';
const wantRail = () =>
  typeof window !== 'undefined' && window.matchMedia
  && window.matchMedia(QUERY).matches;

const Panel = ({ c }) => (
  <>
    <figure className="cr-img">
      <img src={IMG(c.img)} alt={c.name} loading="lazy" />
    </figure>
    <div className="cr-text">
      {/* Kona-r bracket (CG logo er square frame er moto) */}
      <span className="cr-corner cr-corner--tl" aria-hidden="true" />
      <span className="cr-corner cr-corner--br" aria-hidden="true" />
      <div className="cr-kicker">
        <span className="cr-icon" aria-hidden="true"><i className={`fas ${c.icon}`} /></span>
        <span>Under Our Umbrella</span>
      </div>
      <span className="cr-line" aria-hidden="true" />
      <h3 className="cr-name">{c.short}</h3>
      <p className="cr-company">{c.name}</p>
      <h4 className="cr-headline">{c.headline}</h4>
      <p className="cr-desc">{c.description}</p>
      <Link to={c.link} className="cr-btn">
        <span>Visit Website</span>
        <i className="fas fa-arrow-right" />
      </Link>
    </div>
  </>
);

const CompanyRail = () => {
  const [rail, setRail] = useState(wantRail);
  const [active, setActive] = useState(0); // kon company ekhon dekhacche (background chobi)
  const outer = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setRail(wantRail());
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!rail) return undefined;
    const outerEl = outer.current;
    let raf = null;
    // Section er uchchota = track koto ta pashe sorbe + 1 screen
    const size = () => {
      const el = outer.current;
      const tr = track.current;
      if (!el || !tr) return;
      const distance = Math.max(tr.scrollWidth - window.innerWidth, 0);
      el.style.height = `${distance + window.innerHeight}px`;
      el.dataset.distance = distance;
    };
    const move = () => {
      raf = null;
      const el = outer.current;
      const tr = track.current;
      if (!el || !tr) return;
      const distance = Number(el.dataset.distance || 0);
      const top = el.getBoundingClientRect().top;
      const p = Math.min(Math.max(-top / Math.max(distance, 1), 0), 1);
      tr.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
      // Je company r chobi screen er bam-majhe ache, tar chobi dan dike background e
      const slides = [...tr.querySelectorAll('.cr-slide')];
      const target = window.innerWidth * 0.3;
      let best = 0;
      let bestD = Infinity;
      slides.forEach((sl, i) => {
        const r = sl.querySelector('.cr-img').getBoundingClientRect();
        // Screen e dhukle (dan dik theke 15% bhitore) animation shuru, ekbar hole thake
        if (r.left < window.innerWidth * 0.85) sl.classList.add('is-in');
        const d = Math.abs(r.left + r.width / 2 - target);
        if (d < bestD) { bestD = d; best = i; }
      });
      setActive(best);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(move); };
    const onResize = () => { size(); move(); };
    onResize();
    // Chobi load hole width bodlate pare
    const imgs = track.current ? [...track.current.querySelectorAll('img')] : [];
    imgs.forEach((im) => im.addEventListener('load', onResize));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      imgs.forEach((im) => im.removeEventListener('load', onResize));
      if (raf) cancelAnimationFrame(raf);
      if (outerEl) outerEl.style.height = '';
    };
  }, [rail]);

  if (!rail) {
    return (
      <section className="cr-list" aria-label="Our companies">
        {COMPANIES.map((c) => (
          <article key={c.id} className="cr-list__item cg-reveal">
            <Panel c={c} />
          </article>
        ))}
      </section>
    );
  }

  return (
    <section className="cr" ref={outer} aria-label="Our companies">
      <div className="cr-sticky">
        {/* Dan dike halka jayga: active company r chobi (shada overlay soho), crossfade hoy */}
        <div className="cr-photo" aria-hidden="true">
          {COMPANIES.map((c, i) => (
            <img
              key={c.id}
              src={IMG(c.img)}
              alt=""
              className={`cr-photo__img ${i === active ? 'is-active' : ''}`}
            />
          ))}
          <span className="cr-photo__shade" />
        </div>
        {/* Bam dike kalo block (ager moto) */}
        <div className="cr-bg" aria-hidden="true" />
        <div className="cr-track" ref={track}>
          {COMPANIES.map((c) => (
            <article key={c.id} className="cr-slide">
              <Panel c={c} />
            </article>
          ))}
          <div className="cr-end" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

export default CompanyRail;
