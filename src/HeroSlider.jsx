import React, { useCallback, useEffect, useRef, useState } from 'react';
import './hero-slider.css';

/*
 * Shob page er hero: full-width chobi slider + opor e shudhu ekta sentence.
 * Chobi bodlanor somoy 5 ta fali (curtain) upor/nich theke slide kore ashe,
 * tarpor sentence ta niche theke bhese othe.
 *
 * slides   = ['a.jpg', ...] ba [{ img: 'a.jpg', text: 'ei slide er sentence' }]
 * sentence = shob slide er jonno ek-i sentence (slide er nijer text na thakle).
 *            Array dile protita item alada line e (['Line 1', 'Line 2'])
 * size     = 'full' (home page) | 'page' (bhitorer page)
 * overlap  = hero er niche floating card uthe ashle true
 * underHeader = header transparent hoye hero r upore thakle true (CCL)
 * wave     = niche-r wave er rong (porer section er background)
 * eyebrow  = heading er upore chhoto lekha (na dile label)
 * lead     = heading er niche supporting paragraph (optional)
 * actions  = button gulo (optional, JSX)
 * tags     = niche chhoto list, jemon business gulor naam (optional)
 * interval = koto ms por por chobi bodlabe (default SLIDE_MS)
 */
const SLIDE_MS = 4200;
const CURTAIN_MS = 800;
const STRIPS = 5;
// Protibar alada curtain: [fali i er dik (-1 upor theke, 1 nich theke), fali i er delay order]
const CURTAINS = [
  { dir: () => -1, order: (i) => i },
  { dir: () => 1, order: (i) => STRIPS - 1 - i },
  { dir: (i) => (i % 2 ? 1 : -1), order: (i) => i },
];

const src = (name) => `${process.env.PUBLIC_URL}/images/${encodeURI(name)}`;
const reducedMotion = () =>
  Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

const HeroSlider = ({
  slides, sentence, size = 'page', overlap = false, underHeader = false, wave = '#fff', label,
  eyebrow, lead, actions, tags, interval = SLIDE_MS,
}) => {
  const items = slides.map((s) => (typeof s === 'string' ? { img: s } : s));
  const total = items.length;
  // prev = null mane kono curtain cholche na
  const [{ current, prev, run }, setState] = useState({ current: 0, prev: null, run: 0 });
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);

  const go = useCallback((step) => {
    setState((s) => {
      if (s.prev !== null || total < 2) return s; // curtain shesh na hole click ignore
      return {
        current: (s.current + step + total) % total,
        prev: reducedMotion() ? null : s.current,
        run: s.run + 1,
      };
    });
  }, [total]);

  // Curtain shesh hole purono chobi soriye dei
  useEffect(() => {
    if (prev === null) return undefined;
    const id = setTimeout(() => setState((s) => ({ ...s, prev: null })), CURTAIN_MS);
    return () => clearTimeout(id);
  }, [prev, run]);

  // Auto slide (hover korle thame)
  useEffect(() => {
    if (paused || total < 2 || reducedMotion()) return undefined;
    let id;
    const start = () => { id = setTimeout(() => go(1), interval); };
    // Intro (splash) cholle, shesh howar por timer shuru
    if (document.body.classList.contains('cg-splash-on')) {
      window.addEventListener('cg:splash-done', start, { once: true });
    } else {
      start();
    }
    return () => {
      clearTimeout(id);
      window.removeEventListener('cg:splash-done', start);
    };
  }, [paused, total, go, run, interval]);

  // Porer chobi age theke load, jate curtain khali na dekhay
  const nextImg = items[(current + 1) % total].img;
  useEffect(() => { new Image().src = src(nextImg); }, [nextImg]);

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const textOf = (i) => {
    const t = items[i].text || sentence;
    // Protita line alada mask er bhitor theke upore uthe ashe, ekta-r por ekta (--i = delay er jonno)
    return Array.isArray(t)
      ? t.map((line, n) => (
        <span key={line} className="hs__line" style={{ '--i': n }}>
          <span className="hs__line-in">{line}</span>
        </span>
      ))
      : t;
  };
  const curtain = CURTAINS[run % CURTAINS.length];

  return (
    <section
      className={`hs hs--${size} ${overlap ? 'hs--overlap' : ''} ${underHeader ? 'hs--under' : ''} ${lead ? 'hs--rich' : ''}`}
      style={{ '--hs-wave': wave, '--hs-zoom': `${interval + 1000}ms` }}
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={onTouchEnd}
    >
      <div className="hs__media" aria-hidden="true">
        <img key={current} className="hs__img hs__img--zoom" src={src(items[current].img)} alt="" draggable="false" />
        {prev !== null && (
          <div className="hs__curtain" key={run}>
            {Array.from({ length: STRIPS }, (_, i) => (
              <div
                key={i}
                className="hs__strip"
                style={{ '--i': i, '--dir': curtain.dir(i), '--order': curtain.order(i) }}
              >
                <div className="hs__pane hs__pane--old"><img src={src(items[prev].img)} alt="" /></div>
                <div className="hs__pane hs__pane--new"><img src={src(items[current].img)} alt="" /></div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="hs__shade" aria-hidden="true" />

      <div className="hs__content">
        {(eyebrow || label) && <span className="hs__eyebrow">{eyebrow || label}</span>}
        <h1 className="hs__title">
          {prev !== null && (
            <span key={`out-${run}`} className="hs__text hs__text--out" aria-hidden="true">{textOf(prev)}</span>
          )}
          <span key={run} className={`hs__text ${Array.isArray(items[current].text || sentence) ? 'hs__text--lines' : ''}`}>
            {textOf(current)}
          </span>
        </h1>
        {lead && <p className="hs__lead">{lead}</p>}
        {actions && <div className="hs__actions">{actions}</div>}
        {tags && (
          <ul className="hs__tags">
            {tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
      </div>

      <svg className="hs__wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,48 C220,0 430,8 700,44 C960,78 1180,84 1440,34 L1440,91 L0,91 Z" />
      </svg>
    </section>
  );
};

export default HeroSlider;
