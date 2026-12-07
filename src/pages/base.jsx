import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './base.css';

const Base = ({ children, hero, flush = false }) => {
  const location = useLocation();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const isActive = (path) => location.pathname === path;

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
  }, [location.pathname]);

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
              src={process.env.PUBLIC_URL + '/images/cg.png'}
              alt="Convince Group Logo"
              className="company-logo"
            />
            <div className="company-name-wrapper">
              <span className="company-name">Convince</span>
              <span className="company-suffix">Group</span>
            </div>
          </div>
        </Link>

        <nav className={`header-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          {/* ---- Mobile Drawer Header ---- */}
          <div className="mobile-drawer-header">
            <Link to="/" className="mobile-drawer-logo" onClick={onLogoClick}>
              <img
                src={process.env.PUBLIC_URL + '/images/cg.png'}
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
              <i className="fas fa-home nav-icon"></i>
              Home
            </Link>

            <Link
              to="/about"
              className={`nav-link ${isActive('/about') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <i className="fas fa-info-circle nav-icon"></i>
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

            {/* Products dropdown */}
            <div
              className={`menu-item menu-item-right ${mobileDropdown === 'products' ? 'mobile-open' : ''}`}
              onMouseEnter={() => handleMouseEnter('products')}
              onMouseLeave={handleMouseLeave}
            >
              <div className="menu-item-row">
                <Link
                  to="/products"
                  className={`nav-link ${isActive('/products') ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  <i className="fas fa-box-open nav-icon"></i>
                  Products
                </Link>
                <button
                  type="button"
                  className={`dropdown-toggle ${mobileDropdown === 'products' ? 'active' : ''}`}
                  onClick={() => toggleMobileDropdown('products')}
                  aria-label="Toggle Products dropdown"
                >
                  <i className="fas fa-chevron-down"></i>
                </button>
              </div>
              <div
                className={`dropdown-menu ${
                  activeDropdown === 'products' ? 'show' : ''
                } ${mobileDropdown === 'products' ? 'mobile-show' : ''}`}
              >
                <Link to="/cal/products" className="dropdown-item" onClick={closeMobileMenu}>
                  <i className="fas fa-tshirt"></i> Apparel Products
                </Link>
                <Link to="/cza/products" className="dropdown-item" onClick={closeMobileMenu}>
                  <i className="fas fa-grip-lines-vertical"></i> Zipper &amp; Accessories
                </Link>
                <Link to="/cdl/products" className="dropdown-item" onClick={closeMobileMenu}>
                  <i className="fas fa-palette"></i> Dyeing Products
                </Link>
                <Link to="/ccl" className="dropdown-item" onClick={closeMobileMenu}>
                  <i className="fas fa-laptop-code"></i> Software Solutions
                </Link>
              </div>
            </div>

            <Link
              to="/sustainability"
              className={`nav-link ${isActive('/sustainability') ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              <i className="fas fa-leaf nav-icon"></i>
              Sustainability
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

            <div className="mobile-drawer-socials">
              <a href="https://www.facebook.com/profile.php?id=61596986434680" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="https://twitter.com/convincegroup" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="https://linkedin.com/company/convincegroup" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              <a href="https://instagram.com/convincegroup" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://youtube.com/convincegroup" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </nav>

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
        {/* ---- Mobile Footer Top Bar ---- */}
        <div className="mobile-footer-topbar">
          <div className="mobile-footer-brand">
            <img
              src={process.env.PUBLIC_URL + '/images/cg.png'}
              alt="Convince Group"
            />
            <div>
              <h3>Convince Group</h3>
              <p>Building Excellence Since Day One</p>
            </div>
          </div>
          <div className="mobile-footer-quick-links">
            <Link to="/about">About</Link>
            <Link to="/products">Products</Link>
            <Link to="/sustainability">Sustainability</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div className="footer-container">
          <div className="footer-section">
            <div className="footer-logo">
              <img
                src={process.env.PUBLIC_URL + '/images/cg.png'}
                alt="Convince Group"
                className="footer-logo-img"
              />
              <h3>Convince Group</h3>
            </div>
            <p className="company-description">
              A diversified industrial conglomerate in Bangladesh, focused on ready-made
              garments (RMG) manufacturing, garments accessories and packaging, yarn dyeing
              and information and communications technology (ICT)
            </p>

            <div className="follow-us-section">
              <h4 className="follow-us-title">Follow Us</h4>
              <div className="social-links">
                <a href="https://www.facebook.com/profile.php?id=61596986434680" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                <a href="https://twitter.com/convincegroup" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                <a href="https://linkedin.com/company/convincegroup" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                <a href="https://instagram.com/convincegroup" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="https://youtube.com/convincegroup" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4>Our Companies</h4>
            <ul className="footer-links">
              <li><Link to="/cal">Convince Apparels</Link></li>
              <li><Link to="/cza">Convince Zipper</Link></li>
              <li><Link to="/cdl">Convince Dyeing</Link></li>
              <li><Link to="/ccl">Convince Computer</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Products</h4>
            <ul className="footer-links">
              <li><Link to="/cal/products">Apparel Products</Link></li>
              <li><Link to="/cza/products">Zippers &amp; Accessories</Link></li>
              <li><Link to="/cdl/products">Dyeing Services</Link></li>
              <li><Link to="/ccl">Software Solutions</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <span>
                  Plot 68-71, Block K, Road 4<br />
                  Rupnagar C/A, Dhaka 1216, Bangladesh
                </span>
              </div>
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <div className="contact-phone">
                  <span>+880 1234-567890</span>
                  <span>+880 0987-654321</span>
                </div>
              </div>
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <div className="contact-email">
                  <span>info@convincebd.com</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ---- Mobile Contact Quick Cards ---- */}
        <div className="mobile-footer-contact-cards">
          <a href="tel:+8801234567890" className="mobile-contact-card">
            <div className="mobile-contact-icon"><i className="fas fa-phone-alt"></i></div>
            <div>
              <span>Call Us</span>
              <strong>+880 1234-567890</strong>
            </div>
          </a>
          <a href="mailto:info@convincebd.com" className="mobile-contact-card">
            <div className="mobile-contact-icon"><i className="fas fa-envelope"></i></div>
            <div>
              <span>Email Us</span>
              <strong>info@convincebd.com</strong>
            </div>
          </a>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>Copyright © {new Date().getFullYear()} Convince Group. All rights reserved.</p>
            <div className="footer-bottom-links">
              <Link to="/about">About Us</Link>
              <span className="separator">|</span>
              <Link to="/sustainability">Sustainability</Link>
              <span className="separator">|</span>
              <Link to="/contact">Contact</Link>
            </div>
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