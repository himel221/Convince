// BrandShell.jsx - Convince Group er moto header + footer, kono concern er jonno (jemon Apparels).
// Group er base.css er class gulo-i use kore, tai design hubohu same:
//   - header: background nei, scroll korle blur kora halka shada
//   - desktop: dan dike menu icon, hover korle navy carpet menu
//   - footer: full-width shada, bam e logo + social, majhe copyright, dane "Developed by"
// Color gulo company er body class (jemon `brand-cal`) theke ashe.
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../base.css';

const DEFAULT_LOGO = process.env.PUBLIC_URL + '/images/cg-blue.png';
const DOCK_STAY_MS = 2000;

const BrandShell = ({ company, children }) => {
  const LOGO = company.logo ? process.env.PUBLIC_URL + '/images/' + company.logo : DEFAULT_LOGO;
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dockOpen, setDockOpen] = useState(false);
  const dockTimer = useRef(null);

  // Desktop: menu icon e hover korle carpet khule, cursor sorale 2s por gutay
  const openDock = () => {
    clearTimeout(dockTimer.current);
    if (window.innerWidth > 1024) setDockOpen(true);
  };
  const closeDockLater = () => {
    clearTimeout(dockTimer.current);
    dockTimer.current = setTimeout(() => setDockOpen(false), DOCK_STAY_MS);
  };
  useEffect(() => () => clearTimeout(dockTimer.current), []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowTop(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDockOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Esc chaple carpet menu gutiye jay
  useEffect(() => {
    if (!dockOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setDockOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dockOpen]);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 1024) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeMobile = () => setMobileOpen(false);
  // Logo -> company home er hero (already oikhane thakle smooth scroll)
  const onLogoClick = (e) => {
    closeMobile();
    if (location.pathname === company.home) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const wordmark = (
    <>
      <span className="company-name">Convince</span>
      <span className="company-suffix">{company.suffix}</span>
    </>
  );

  return (
    <>
      <header className={`header brand-header ${isScrolled ? 'scrolled' : ''}`}>
        <Link to={company.home} className="logo-container" onClick={onLogoClick} aria-label={`${company.name} home`}>
          <div className="logo-wrapper">
            <img src={LOGO} alt="" className="company-logo" />
            <div className="company-name-wrapper">{wordmark}</div>
          </div>
        </Link>

        <div
          className={`nav-dock ${dockOpen ? 'is-open' : ''}`}
          onMouseEnter={openDock}
          onMouseLeave={closeDockLater}
        >
          <button
            type="button"
            className="nav-dock__btn"
            onClick={() => { clearTimeout(dockTimer.current); setDockOpen((o) => !o); }}
            aria-label={dockOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={dockOpen}
          >
            <span className="nav-dock__icon" aria-hidden="true"><i /><i /><i /></span>
          </button>

          <nav className={`header-menu ${mobileOpen ? 'open' : ''}`} aria-label={`${company.name} navigation`}>
            {/* Mobile drawer er matha */}
            <div className="mobile-drawer-header">
              <Link to={company.home} className="mobile-drawer-logo" onClick={onLogoClick}>
                <img src={LOGO} alt="" />
                <div>
                  <span className="mobile-drawer-name">Convince</span>
                  <span className="mobile-drawer-suffix">{company.suffix}</span>
                </div>
              </Link>
              <button type="button" className="mobile-close-btn" onClick={closeMobile} aria-label="Close menu">
                <i className="fas fa-times" />
              </button>
            </div>

            <div className="mobile-nav-links">
              {company.nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`nav-link ${location.pathname === n.to ? 'active' : ''}`}
                  onClick={closeMobile}
                >
                  <i className={`fas ${n.icon || 'fa-circle'} nav-icon`} />
                  {n.label}
                </Link>
              ))}
            </div>

            <div className="mobile-drawer-footer">
              <a href="tel:+88029023886" className="mobile-cta-btn">
                <i className="fas fa-phone-alt" /> Call Us Now
              </a>
              <div className="mobile-drawer-contact">
                <a href="mailto:info@convincebd.com"><i className="fas fa-envelope" /> info@convincebd.com</a>
                <p><i className="fas fa-map-marker-alt" /> Rupnagar C/A, Dhaka 1216</p>
              </div>
            </div>
          </nav>
        </div>

        <button
          type="button"
          className={`hamburger ${mobileOpen ? 'active' : ''}`}
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <span /><span /><span />
        </button>
      </header>

      {mobileOpen && <div className="mobile-overlay" onClick={closeMobile} />}

      <main className="brand-main">{children}</main>

      <footer className="footer brand-footer">
        <div className="footer-card">
          <div className="footer-row">
            <div className="footer-brand">
              <Link to={company.home} className="footer-logo" aria-label={`${company.name} home`}>
                <img src={LOGO} alt="" className="footer-logo-img" />
                <span className="footer-wordmark">
                  <strong>Convince</strong>
                  <small>{company.suffix}</small>
                </span>
              </Link>
              <div className="social-links">
                <a href={company.facebook} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook"><i className="fab fa-facebook" /></a>
                <a href="https://twitter.com/convincegroup" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="X (Twitter)"><i className="fab fa-x-twitter" /></a>
                <a href="https://linkedin.com/company/convincegroup" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn"><i className="fab fa-linkedin" /></a>
                <a href="https://instagram.com/convincegroup" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram"><i className="fab fa-instagram" /></a>
              </div>
            </div>

            <p className="footer-copy">Copyright © {new Date().getFullYear()} {company.name}</p>

            <p className="footer-credit">
              Developed by <Link to="/ccl">Convince Computer Ltd.</Link>
            </p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`scroll-to-top ${showTop ? 'show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
      >
        <i className="fas fa-arrow-up" />
      </button>
    </>
  );
};

export default BrandShell;
