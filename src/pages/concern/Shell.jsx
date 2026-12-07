import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './shell.css';

/*
 * Convince Group er concern (Apparels, Zipper ...) gulor shared header + footer.
 * Company-specific jinish (nav, nam, link) `company` config theke ashe.
 *
 * company = {
 *   name: 'Convince Apparels Ltd.', suffix: 'Apparels',
 *   home: '/cal', nav: [{ to, label }], contactPath: '/cal/contact',
 *   facebook: 'https://...'
 * }
 * `flush` = page nijer hero diye shuru hoy, tai default padding lagbe na.
 */
const LOGO = process.env.PUBLIC_URL + '/images/cg.png';

const socialLinks = (facebook) => [
  { href: facebook, icon: 'fa-facebook-f', label: 'Facebook' },
  { href: 'https://twitter.com/convincegroup', icon: 'fa-twitter', label: 'Twitter' },
  { href: 'https://linkedin.com/company/convincegroup', icon: 'fa-linkedin-in', label: 'LinkedIn' },
  { href: 'https://instagram.com/convincegroup', icon: 'fa-instagram', label: 'Instagram' },
  { href: 'https://youtube.com/convincegroup', icon: 'fa-youtube', label: 'YouTube' },
];

const Shell = ({ company, children, flush = false }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const SOCIAL = socialLinks(company.facebook);

  // Logo -> this company's home page hero (smooth scroll if already there)
  const onLogoClick = (e) => {
    setMenuOpen(false);
    if (location.pathname === company.home) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 30);
      setShowTop(window.scrollY > 500);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header className={`aps-header ${isScrolled ? 'is-scrolled' : ''}`}>
        {/* Utility bar */}
        <div className="aps-topbar">
          <div className="aps-wrap aps-topbar__inner">
            <div className="aps-topbar__info">
              <a href="tel:+88029023886"><i className="fas fa-phone" /> +880 2 9023886</a>
              <a href="mailto:info@convincebd.com"><i className="fas fa-envelope" /> info@convincebd.com</a>
              <span className="aps-topbar__hide-sm"><i className="fas fa-clock" /> Sat – Thu, 9:00 AM – 6:00 PM</span>
            </div>
            <div className="aps-topbar__links">
              <Link to="/">Convince Group</Link>
              <span className="aps-topbar__sep" />
              {SOCIAL.slice(0, 3).map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <i className={`fab ${s.icon}`} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className="aps-bar">
          <div className="aps-wrap aps-bar__inner">
            <Link to={company.home} className="aps-brand" onClick={onLogoClick} aria-label={`${company.name} home`}>
              <img src={LOGO} alt="Convince Group Logo" className="aps-brand__logo" />
              <span className="aps-brand__text">
                <strong>Convince</strong>
                <small>{company.suffix}</small>
              </span>
            </Link>

            <nav className={`aps-nav ${menuOpen ? 'is-open' : ''}`} aria-label={`${company.name} navigation`}>
              <ul>
                {company.nav.map((n) => (
                  <li key={n.to}>
                    <NavLink to={n.to} end className={({ isActive }) => `aps-nav__link ${isActive ? 'is-active' : ''}`}>
                      {n.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <Link to={company.contactPath} className="aps-btn aps-btn--light aps-nav__cta">
                Request a Quote <i className="fas fa-arrow-right" />
              </Link>
            </nav>

            <button
              type="button"
              className={`aps-burger ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>
      {menuOpen && <div className="aps-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />}

      <main className={`aps-main ${flush ? 'aps-main--flush' : ''}`}>
        {children}
      </main>

      <footer className="aps-footer">
        <div className="aps-wrap aps-footer__grid">
          <div className="aps-footer__brand">
            <div className="aps-footer__logo">
              <img src={LOGO} alt="Convince Group" />
              <div>
                <strong>{company.name}</strong>
                <span>A concern of Convince Group</span>
              </div>
            </div>
            <p>
              A diversified industrial conglomerate in Bangladesh, focused on ready-made garments (RMG)
              manufacturing, garments accessories and packaging, yarn dyeing and information and
              communications technology (ICT)
            </p>
            <div className="aps-footer__social">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <i className={`fab ${s.icon}`} />
                </a>
              ))}
            </div>
          </div>

          <div className="aps-footer__col">
            <h4>{company.name.replace(/ Ltd\.$/, '')}</h4>
            <ul>
              {company.nav.map((n) => (
                <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="aps-footer__col">
            <h4>Important Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/companies">Our Companies</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to={company.contactPath}>Contact Us</Link></li>
            </ul>
          </div>

          <div className="aps-footer__col aps-footer__contact">
            <h4>Contact Info</h4>
            {/* li/p na: JustifyText address line gulo stretch kore dey */}
            <div className="aps-footer__contact-list">
              <div>
                <i className="fas fa-location-dot" />
                <span>Plot 68-71, Block K, Road 4<br />Rupnagar C/A, Dhaka 1216, Bangladesh</span>
              </div>
              <div>
                <i className="fas fa-phone" />
                <span>+880 1234-567890<br />+880 0987-654321</span>
              </div>
              <div>
                <i className="fas fa-envelope" />
                <span>info@convincebd.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="aps-footer__bottom">
          <div className="aps-wrap aps-footer__bottom-inner">
            <p>Copyright © {new Date().getFullYear()} Convince Group. All rights reserved.</p>
            <div>
              <Link to="/terms">Terms of Use</Link>
              <Link to="/sitemap">Sitemap</Link>
            </div>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`aps-totop ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <i className="fas fa-arrow-up" />
      </button>
    </>
  );
};

export default Shell;
