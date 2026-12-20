import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { brandOf, BrandLogo } from './brands.jsx';
import './page-transition.css';

/*
 * Ek page theke onno page e gele company intro (Splash) er moto animation:
 *   1. Duita kalo diagonal panel du kona theke eshe majhe mile (bondho)
 *   2. Majhe je page e jacchi tar brand er logo (kalo-shada) niche theke bhore uthe
 *   3. Panel duita abar diagonally du dike shore gie notun page dekhay
 * - Shudhu path bodlale animation; ?category=... ba #section bodlale page shathe shathe bodlay.
 * - Website prothom khulle animation hoy na (tokhon Splash dekhay).
 */
const CLOSE_MS = 520;  // panel bondho hote
const HOLD_MS = 460;   // bondho obosthay logo bhore uthe
const OPEN_MS = 760;   // panel khulte

const reducedMotion = () =>
  Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

export function usePageTransition() {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const [stage, setStage] = useState('idle'); // 'idle' | 'closing' | 'opening'
  const [target, setTarget] = useState(location); // je page e jacchi (logo er jonno)

  useEffect(() => {
    if (location === shown) return undefined;
    // Ek-i page (shudhu query / hash bodlalo): animation chara
    if (location.pathname === shown.pathname || reducedMotion()) {
      setShown(location);
      return undefined;
    }
    setTarget(location);
    setStage('closing');
    const swap = setTimeout(() => {
      setShown(location);
      setStage('opening');
    }, CLOSE_MS + HOLD_MS);
    const done = setTimeout(() => setStage('idle'), CLOSE_MS + HOLD_MS + OPEN_MS);
    // Druto arekta link e click korle ager timer baad, notun ta chole
    return () => {
      clearTimeout(swap);
      clearTimeout(done);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  return { shown, stage, target };
}

const PageTransition = ({ stage, target }) => {
  const brand = brandOf(target.pathname);
  return (
    <div className={`pt pt--${stage} ${brand.isGroup ? '' : 'pt--company'}`} aria-hidden="true">
      <div className="pt__half pt__half--a" />
      <div className="pt__half pt__half--b" />

      <div className="pt__center">
        {/* key: protibar notun kore fill animation shuru hoy */}
        <div key={`${target.key}-${brand.id}`} className={`pt__logo ${brand.light ? 'pt__logo--light' : ''}`}>
          <BrandLogo brand={brand} className="pt__logo-ghost" markClass="pt__mark" />
          <BrandLogo brand={brand} className="pt__logo-fill" markClass="pt__mark" />
        </div>
        <div className="pt__name">
          <strong>{brand.name}</strong>
          <span>{brand.legal}</span>
        </div>
      </div>
    </div>
  );
};

export default PageTransition;
