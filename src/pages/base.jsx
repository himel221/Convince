import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './base.css';

const Base = ({ children, hero, flush = false }) => {
  const location = useLocation();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  // Desktop: menu icon e hover korle carpet er moto menu khule (dockOpen)
  const [dockOpen, setDockOpen] = useState(false);
  // Cursor sorale menu 2 second khola thake, tarpor gutiye jay
  const dockTimer = useRef(null);
  const DOCK_STAY_MS = 2000;
  const openDock = () => {
    clearTimeout(dockTimer.current);
    if (window.innerWidth > 1024) setDockOpen(true);
  };
  const closeDockLater = () => {
    clearTimeout(dockTimer.current);
    dockTimer.current = setTimeout(() => {
      setDockOpen(false);
      setActiveDropdown(null);
    }, DOCK_STAY_MS);
  };
  useEffect(() => () => clearTimeout(dockTimer.current), []);

  const isActive = (path) => location.pathname === path;

  // Convince Group er brand color (Midnight Navy) shudhu Group page e - body class diye
  useLayoutEffect(() => {
    document.body.classList.add('cg-blue', 'cg-chrome');
    return () => document.body.classList.remove('cg-blue', 'cg-chrome');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setMobileDropdown(null);
    setActiveDropdown(null);
    setDockOpen(false);
  }, [location.pathname]);

  // Esc chaple carpet menu gutiye jay
  useEffect(() => {
    if (!dockOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setDockOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dockOpen]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setIsMobileMenuOpen(false);
        setMobileDropdown(null);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseEnter = (menu) => {
    if (window.innerWidth > 1024) setActiveDropdown(menu);
  };
  const handleMouseLeave = () => {
    if (window.innerWidth > 1024) setActiveDropdown(null);
  };
  const toggleMobileDropdown = (menu) => {
    setMobileDropdown(mobileDropdown === menu ? null : menu);
  };
  // Logo -> group home hero (smooth scroll if already on the home page)
  const onLogoClick = (e) => {
    closeMobileMenu();
    if (location.pathname === '/' || location.pathname === '/home') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMobileDropdown(null);
  };
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <Link to="/" className="logo-container" onClick={onLogoClick}>
          <div className="logo-wrapper">
            <img
              src={process.env.PUBLIC_URL + '/images/cg-blue.png'}
              alt="Convince Group Logo"
              className="company-logo"
            />
            <div className="company-name-wrapper">
              <span className="company-name">Convince</span>
              <span className="company-suffix">Group</span>
            </div>
          </div>
        </Link>

        {/* Desktop: dan dike menu icon; hover e icon theke bam dike carpet er moto menu khule */}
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
          <span className="nav-dock__icon" aria-hidden="true">
            <i></i><i></i><i></i>
          </span>
        </button>

        <nav className={`header-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          {/* ---- Mobile Drawer Header ---- */}
          <div className="mobile-drawer-header">
            <Link to="/" className="mobile-drawer-logo" onClick={onLogoClick}>
              <img
                src={process.env.PUBLIC_URL + '/images/cg-blue.png'}
                alt="Convince Group"
              />
              <div>
                <span className="mobile-drawer-name">Convince</span>
                <span className="mobile-drawer-suffix">Group</span>
              </div>
            </Link>
            <button
              type="button"
              className="mobile-close-btn"
              onClick={closeMobileMenu}
              aria-label="Close menu"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          {/* ---- Nav Links ---- */}
          <div className="mobile-nav-links">
            <Link
              to="/home"
              className={`nav-link ${isActive('/home') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <i className="fas fa-house nav-icon"></i>
              Home
            </Link>

            <Link
              to="/about"
              className={`nav-link ${isActive('/about') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <i className="fas fa-circle-info nav-icon"></i>
              About Us
            </Link>

            {/* Companies dropdown */}
            <div
              className={`menu-item ${mobileDropdown === 'companies' ? 'mobile-open' : ''}`}
              onMouseEnter={() => handleMouseEnter('companies')}
              onMouseLeave={handleMouseLeave}
            >
              <div className="menu-item-row">
                <Link
                  to="/companies"
                  className={`nav-link ${isActive('/companies') ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  <i className="fas fa-building nav-icon"></i>
                  Companies
                </Link>
                <button
                  type="button"
                  className={`dropdown-toggle ${mobileDropdown === 'companies' ? 'active' : ''}`}
                  onClick={() => toggleMobileDropdown('companies')}
                  aria-label="Toggle Companies dropdown"
                >
                  <i className="fas fa-chevron-down"></i>
                </button>
              </div>
              <div
                className={`dropdown-menu ${
                  activeDropdown === 'companies' ? 'show' : ''
                } ${mobileDropdown === 'companies' ? 'mobile-show' : ''}`}
              >
                <Link to="/cal" className="dropdown-item" target="_blank" rel="noopener noreferrer" onClick={closeMobileMenu}>
                  <i className="fas fa-tshirt"></i> Convince Apparels Ltd.
                </Link>
                <Link to="/cza" className="dropdown-item" target="_blank" rel="noopener noreferrer" onClick={closeMobileMenu}>
                  <i className="fas fa-grip-lines-vertical"></i> Convince Zipper &amp; Accessories Ltd.
                </Link>
                <Link to="/cdl" className="dropdown-item" target="_blank" rel="noopener noreferrer" onClick={closeMobileMenu}>
                  <i className="fas fa-palette"></i> Convince Dyeing Industries Ltd.
                </Link>
                <Link to="/ccl" className="dropdown-item" target="_blank" rel="noopener noreferrer" onClick={closeMobileMenu}>
                  <i className="fas fa-laptop-code"></i> Convince Computer Ltd.
                </Link>
              </div>
            </div>

            <Link
              to="/sustainability"
              className={`nav-link ${isActive('/sustainability') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <i className="fas fa-seedling nav-icon"></i>
              Our Impact
            </Link>

            <Link
              to="/contact"
              className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <i className="fas fa-envelope nav-icon"></i>
              Contact Us
            </Link>
          </div>

          {/* ---- Mobile Drawer Footer ---- */}
          <div className="mobile-drawer-footer">
            <a href="tel:+8801234567890" className="mobile-cta-btn">
              <i className="fas fa-phone-alt"></i>
              Call Us Now
            </a>

            <div className="mobile-drawer-contact">
              <a href="mailto:info@convincebd.com">
                <i className="fas fa-envelope"></i>
                info@convincebd.com
              </a>
              <p>
                <i className="fas fa-map-marker-alt"></i>
                Rupnagar C/A, Dhaka 1216
              </p>
            </div>
          </div>
        </nav>
        </div>

        <button
          type="button"
          className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {isMobileMenuOpen && <div className="mobile-overlay" onClick={closeMobileMenu} />}

      {/* Full-width hero (jemon home page slider) - content er padding er baire */}
      {hero}

      <div className={`content${flush ? ' content-flush' : ''}`}>{children}</div>

      {/* ---- Mobile Sticky CTA Bar ---- */}
      <div className="mobile-cta-bar">
        <a href="tel:+8801234567890" className="mobile-cta-item">
          <i className="fas fa-phone-alt"></i>
          <span>Call</span>
        </a>
        <a
          href="https://wa.me/8801234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-cta-item whatsapp"
        >
          <i className="fab fa-whatsapp"></i>
          <span>WhatsApp</span>
        </a>
        <a href="mailto:info@convincebd.com" className="mobile-cta-item">
          <i className="fas fa-envelope"></i>
          <span>Email</span>
        </a>
      </div>

      <footer className="footer">
        <div className="footer-card">
          <div className="footer-row">
            {/* Bam: logo + wordmark, tar niche social icon */}
            <div className="footer-brand">
              <Link to="/" className="footer-logo" aria-label="Convince Group home">
                <img
                  src={process.env.PUBLIC_URL + '/images/cg-blue.png'}
                  alt=""
                  className="footer-logo-img"
                />
                <span className="footer-wordmark">
                  <strong>Convince</strong>
                  <small>Group</small>
                </span>
              </Link>
              <div className="social-links">
                <a href="https://www.facebook.com/profile.php?id=61596986434680" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
                <a href="https://twitter.com/convincegroup" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="X (Twitter)"><i className="fab fa-x-twitter"></i></a>
                <a href="https://linkedin.com/company/convincegroup" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                <a href="https://instagram.com/convincegroup" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              </div>
            </div>

            {/* Majhe: copyright */}
            <p className="footer-copy">Copyright © {new Date().getFullYear()} Convince Group</p>

            {/* Dan: developer credit */}
            <p className="footer-credit">
              Developed by <Link to="/ccl">Convince Computer Ltd.</Link>
            </p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`scroll-to-top ${showScrollTop ? 'show' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </>
  );
};

export default Base;