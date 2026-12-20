import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { GROUP_LOGO, brandOf, BrandLogo } from './brands.jsx';
import './splash.css';

/*
 * Website / company site e dhukle prothome LOGO soho corporate intro, tarpor page.
 * - Convince Group (/, /about ...): Group er logo
 * - Company (/cal, /cza, /cdl, /ccl): company logo + "A concern of" + Convince Group logo
 * Logo niche theke upore bhore uthe (loading), tarpor screen ta diagonally du-bhag hoye khule jay.
 * Protita brand ek session e ekbar dekhay (sessionStorage).
 * Cholar somoy body te 'cg-splash-on' thake; shesh hole 'cg:splash-done' event pathay.
 */
const KEY = (id) => `cg-splash-${id}`;
const seen = (id) => { try { return sessionStorage.getItem(KEY(id)) === '1'; } catch { return false; } };
const markSeen = (id) => { try { sessionStorage.setItem(KEY(id), '1'); } catch { /* private mode */ } };
const reducedMotion = () =>
  Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

const FIRST_MS = 2600; // website prothom khulle
const NAV_MS = 2000;   // site er bhitor theke onno company te gele
const MAX_MS = 4500;
const EXIT_MS = 1000;

let firstLoad = true;

const Logo = BrandLogo;

const Splash = () => {
  const { pathname } = useLocation();
  const brand = brandOf(pathname);
  const [state, setState] = useState(null); // { brand, phase: 'show' | 'exit' }

  // Notun brand e dhukle (ager bar na dekhe thakle) intro shuru. Layout effect: page er effect er age body class bose.
  useLayoutEffect(() => {
    const isFirst = firstLoad;
    firstLoad = false;
    if (seen(brand.id)) return;
    markSeen(brand.id);
    document.body.classList.add('cg-splash-on');
    document.body.style.overflow = 'hidden';
    setState({ brand, phase: 'show', min: isFirst ? FIRST_MS : NAV_MS });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brand.id]);

  const phase = state && state.phase;

  useEffect(() => {
    if (phase !== 'show') return undefined;
    const started = performance.now();
    const min = reducedMotion() ? 900 : state.min;
    let minTimer;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      document.body.classList.remove('cg-splash-on');
      document.body.style.overflow = '';
      window.dispatchEvent(new Event('cg:splash-done'));
      setState((s) => s && { ...s, phase: 'exit' });
    };
    const onLoad = () => { minTimer = setTimeout(finish, Math.max(min - (performance.now() - started), 0)); };
    if (document.readyState === 'complete') onLoad();
    else window.addEventListener('load', onLoad, { once: true });
    const maxTimer = setTimeout(finish, MAX_MS);
    return () => {
      window.removeEventListener('load', onLoad);
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  useEffect(() => {
    if (phase !== 'exit') return undefined;
    const t = setTimeout(() => setState(null), reducedMotion() ? 300 : EXIT_MS);
    return () => clearTimeout(t);
  }, [phase]);

  if (!state) return null;
  const b = state.brand;

  return (
    <div
      className={`cg-splash ${phase === 'exit' ? 'is-exit' : ''} ${b.isGroup ? 'cg-splash--group' : 'cg-splash--company'}`}
      role="status"
      aria-label={`Loading ${b.name} ${b.legal}`}
      style={{ '--sp-dur': `${state.min - 400}ms` }}
    >
      {/* Diagonal du-bhag: exit e dui dike shore jay */}
      <div className="cg-splash__half cg-splash__half--a" aria-hidden="true" />
      <div className="cg-splash__half cg-splash__half--b" aria-hidden="true" />
      <div className="cg-splash__grid" aria-hidden="true" />

      <div className="cg-splash__center">
        {/* Logo: halka copy er opor ashol logo niche theke bhore uthe */}
        <div className={`cg-splash__logo ${b.light ? 'cg-splash__logo--light' : ''}`}>
          <Logo brand={b} className="cg-splash__logo-ghost" />
          <Logo brand={b} className="cg-splash__logo-fill" />
        </div>

        <div className="cg-splash__brand">
          <strong>{b.name}</strong>
          <span>{b.legal}</span>
        </div>
        <div className="cg-splash__rule" aria-hidden="true" />

        {b.isGroup ? (
          <p className="cg-splash__tag">{b.tag}</p>
        ) : (
          <div className="cg-splash__parent">
            <span className="cg-splash__parent-label">A concern of</span>
            <span className="cg-splash__parent-brand">
              <img src={GROUP_LOGO} alt="" />
              <span>
                <strong>Convince</strong>
                <small>Group</small>
              </span>
            </span>
          </div>
        )}
      </div>

      <div className="cg-splash__foot" aria-hidden="true">
        <span>{b.isGroup ? 'Since 1988' : b.tag}</span>
        <span className="cg-splash__bar"><span /></span>
        <span>Dhaka, Bangladesh</span>
      </div>
    </div>
  );
};

export default Splash;
