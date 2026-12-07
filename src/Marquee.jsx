import React, { useEffect, useRef } from 'react';
import './marquee.css';

/*
 * Marquee — auto scroll strip (left/right) jeta user nijeo control korte pare:
 *   - ‹ › arrow button
 *   - mouse diye drag, mobile e swipe
 *   - trackpad / shift + mouse wheel diye pashe scroll
 * Hover, drag ba button chaple auto scroll thame; chere dile kichukkhon por abar chole.
 *
 * children  : item gulo `copies` bar repeat kora (seamless loop er jonno), track e boshbe
 * direction : 'rtl' = content dan theke bame jay, 'ltr' = bam theke dane
 * duration  : ek copy puro ghurte koto second (ager CSS animation er speed)
 * className / trackClassName : page er nijer viewport & track class (mask, gap ityadi)
 * as        : track er tag ('div' / 'ul')
 */
const RESUME_DELAY = 2500; // user chere dewar por auto scroll abar shuru (ms)
const TWEEN_MS = 550;

export default function Marquee({
  children,
  className = '',
  trackClassName = '',
  wrapClassName = '',
  direction = 'rtl',
  duration = 45,
  copies = 2,
  as: Track = 'div',
  label,
  controls = true,
}) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const state = useRef({
    pos: 0,          // koto px shorano (0 .. period)
    period: 0,       // ek copy r width
    hover: false,
    drag: null,      // { x, pos }
    moved: false,    // drag hole click cancel
    resumeAt: 0,
    tween: null,     // { from, to, start }
  });

  useEffect(() => {
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return undefined;
    const s = state.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sign = direction === 'ltr' ? -1 : 1;

    const measure = () => {
      const kids = track.children;
      const per = kids.length / copies;
      s.period = Number.isInteger(per) && per > 0 && kids[per]
        ? kids[per].offsetLeft - kids[0].offsetLeft
        : track.scrollWidth / copies;
    };
    const wrap = (x) => {
      const p = s.period;
      if (p <= 0) return x;
      return ((x % p) + p) % p;
    };
    const render = () => {
      track.style.transform = `translate3d(${-wrap(s.pos)}px, 0, 0)`;
    };
    const pauseFor = (ms = RESUME_DELAY) => {
      s.resumeAt = performance.now() + ms;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    // ---- auto scroll loop ----
    let last = performance.now();
    let raf;
    const tick = (now) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (s.tween) {
        const t = Math.min((now - s.tween.start) / TWEEN_MS, 1);
        const ease = 1 - (1 - t) ** 3;
        s.pos = s.tween.from + (s.tween.to - s.tween.from) * ease;
        if (t === 1) {
          s.tween = null;
          pauseFor();
        }
        render();
      } else if (!reduce && !s.hover && !s.drag && now >= s.resumeAt && s.period > 0) {
        s.pos = wrap(s.pos + (s.period / duration) * dt * sign);
        render();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // ---- drag / swipe ----
    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      s.tween = null;
      s.drag = { x: e.clientX, y: e.clientY, pos: s.pos, axis: null };
      s.moved = false;
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    };
    const onMove = (e) => {
      const d = s.drag;
      if (!d) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.axis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        d.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      }
      if (d.axis !== 'x') return; // vertical hole page scroll hok
      s.moved = true;
      s.pos = d.pos - dx;
      render();
    };
    const onUp = () => {
      s.drag = null;
      pauseFor();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
    // drag korle link/card er click jeno na hoy
    const onClickCapture = (e) => {
      if (s.moved) {
        e.preventDefault();
        e.stopPropagation();
        s.moved = false;
      }
    };
    // trackpad / shift + wheel
    const onWheel = (e) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return;
      e.preventDefault();
      s.tween = null;
      s.pos += dx;
      render();
      pauseFor();
    };
    const onEnter = (e) => { if (e.pointerType === 'mouse') s.hover = true; };
    const onLeave = () => { s.hover = false; };
    const noGhost = (e) => e.preventDefault();

    vp.addEventListener('pointerdown', onDown);
    vp.addEventListener('click', onClickCapture, true);
    vp.addEventListener('wheel', onWheel, { passive: false });
    vp.addEventListener('pointerenter', onEnter);
    vp.addEventListener('pointerleave', onLeave);
    vp.addEventListener('dragstart', noGhost);

    // arrow button er jonno
    s.step = (dir) => {
      const amount = Math.max(vp.clientWidth * 0.6, 240);
      const from = s.tween ? s.tween.to : s.pos;
      s.tween = { from: s.pos, to: from + dir * amount, start: performance.now() };
    };

    render();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      onUp();
      vp.removeEventListener('pointerdown', onDown);
      vp.removeEventListener('click', onClickCapture, true);
      vp.removeEventListener('wheel', onWheel);
      vp.removeEventListener('pointerenter', onEnter);
      vp.removeEventListener('pointerleave', onLeave);
      vp.removeEventListener('dragstart', noGhost);
    };
  }, [direction, duration, copies]);

  const step = (dir) => state.current.step && state.current.step(dir);

  return (
    <div className={`mq ${wrapClassName}`} role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={viewportRef} className={`mq__viewport ${className}`}>
        <Track ref={trackRef} className={`mq__track ${trackClassName}`}>
          {children}
        </Track>
      </div>
      {controls && (
        <>
          <button type="button" className="mq__btn mq__btn--prev" onClick={() => step(-1)} aria-label="Scroll left">
            <i className="fas fa-chevron-left" />
          </button>
          <button type="button" className="mq__btn mq__btn--next" onClick={() => step(1)} aria-label="Scroll right">
            <i className="fas fa-chevron-right" />
          </button>
        </>
      )}
    </div>
  );
}
