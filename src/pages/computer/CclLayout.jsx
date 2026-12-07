import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { IMG, PRODUCTS, SERVICES, CONTACT, productPath, servicePath } from './computerData.js';

import CclChatDock from './CclChatDock.jsx';
import './computer.css';

const MAP_QUERY = 'Convince Group, Rupnagar, Mirpur, Dhaka 1216'; // same as the group Contact page
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

/* Illustrated "picture" for each service (or a photo if service.img is set) */
const SCENES = {
  custom: () => (
    <div className="ccl-art-window">
      <div className="ccl-art-bar"><i /><i /><i /><span>app/workflow.js</span></div>
      <div className="ccl-art-code">
        {[['k', 38], ['f', 62], ['s', 48], ['f', 70], ['c', 40], ['k', 55], ['s', 66], ['f', 34]].map(([c, w], i) => (
          <span key={i} style={{ '--w': `${w}%`, '--d': `${i * 120}ms`, '--in': `${(i % 3) * 14}px` }} className={`ccl-art-line ccl-art-${c}`} />
        ))}
        <span className="ccl-art-caret" />
      </div>
    </div>
  ),
  web: () => (
    <div className="ccl-art-window">
      <div className="ccl-art-bar"><i /><i /><i /><span>www.yourcompany.com</span></div>
      <div className="ccl-art-web">
        <div className="ccl-art-web-nav"><b /><span /><span /><span /></div>
        <div className="ccl-art-web-hero"><span /><span /><em /></div>
        <div className="ccl-art-web-cards"><i /><i /><i /></div>
      </div>
    </div>
  ),
  erp: () => (
    <div className="ccl-art-cloud">
      <svg viewBox="0 0 300 220" className="ccl-art-links" aria-hidden="true">
        <path d="M150 80 L60 170" /><path d="M150 80 L150 180" /><path d="M150 80 L240 170" />
      </svg>
      <span className="ccl-art-cloud-core"><i className="fas fa-database" /></span>
      {[['fa-users-gear', 'HR', 'l'], ['fa-file-invoice-dollar', 'Accounts', 'm'], ['fa-boxes-stacked', 'Inventory', 'r']].map(([ic, t, p]) => (
        <span key={t} className={`ccl-art-node ccl-art-node-${p}`}><i className={`fas ${ic}`} />{t}<em /></span>
      ))}
    </div>
  ),
  consult: () => (
    <div className="ccl-art-window">
      <div className="ccl-art-bar"><i /><i /><i /><span>roadmap.pdf</span></div>
      <div className="ccl-art-road">
        <div className="ccl-art-chart">
          {[30, 42, 38, 58, 66, 80].map((h, i) => <span key={i} style={{ '--h': `${h}%`, '--d': `${i * 90}ms` }} />)}
        </div>
        <div className="ccl-art-miles">
          {['Q1 Audit', 'Q2 ERP', 'Q3 Mobile', 'Q4 Cloud'].map((m, i) => <span key={m} className={i < 2 ? 'done' : ''}>{m}</span>)}
        </div>
      </div>
    </div>
  ),
  qa: () => (
    <div className="ccl-art-chat">
      <div className="ccl-art-bubble in" style={{ '--d': '0ms' }}>Running regression suite: 248 test cases</div>
      <div className="ccl-art-bubble out" style={{ '--d': '350ms' }}>246 passed · 2 defects logged</div>
      <div className="ccl-art-bubble out" style={{ '--d': '700ms' }}>Defects fixed and retested</div>
      <div className="ccl-art-ticket" style={{ '--d': '1050ms' }}><i className="fas fa-circle-check" /> Release approved</div>
    </div>
  ),
};

export const ServiceArt = ({ service, index }) => {
  const Scene = SCENES[service.key];
  return (
    <div className={`ccl-art ccl-art--${service.key}`}>
      {service.img ? (
        <img src={IMG(service.img)} alt={service.title} className="ccl-art-photo" />
      ) : (
        <>
          <span className="ccl-art-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div className="ccl-art-stage" aria-hidden="true">{Scene ? <Scene /> : <i className={`fas ${service.icon} ccl-art-fallback`} />}</div>
        </>
      )}
      <span className="ccl-art-badge"><i className={`fas ${service.icon}`} /> {service.title}</span>
    </div>
  );
};

/* Product visual: photo if we have one, otherwise a designed cover */
export const ProductCover = ({ product, className = '' }) => (
  product.img ? (
    <img src={IMG(product.img)} alt={product.title} className={`ccl-cover-img ${className}`} draggable="false" />
  ) : (
    <div className={`ccl-cover-art ${className}`} aria-hidden="true">
      <i className={`fas ${product.icon}`} />
    </div>
  )
);

/* Technology logo with a text fallback if the CDN image fails */
export const TechLogo = ({ tech, size = 'md' }) => {
  const [failed, setFailed] = useState(false);
  return (!tech.logo || failed) ? (
    <span className={`ccl-techlogo-fallback ccl-techlogo-${size}`} role="img" aria-label={tech.name}>
      {tech.icon ? <i className={`fas ${tech.icon}`} /> : tech.name.slice(0, 2)}
    </span>
  ) : (
    <img
      src={tech.logo}
      alt={tech.name}
      className={`ccl-techlogo ccl-techlogo-${size}`}
      loading="lazy"
      draggable="false"
      onError={() => setFailed(true)}
    />
  );
};

/* Smooth scroll to a section, leaving room for the fixed header */
export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
};

/* Main menu. `menu` opens a dropdown; `id` is the section on /ccl it scrolls to. */
const NAV = [
  { id: 'products', label: 'Products', menu: 'products' },
  { id: 'services', label: 'Services', menu: 'services' },
  { id: 'tech', label: 'Technologies' },
  { id: 'about', label: 'About CCL', to: '/ccl/about' },
];
const SPY_IDS = ['products', 'services', 'why', 'process', 'industries', 'tech', 'faq', 'contact'];

/* Header (utility bar + main menu) and footer shared by every Convince Computer page */
const CclLayout = ({ children }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === '/ccl';
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(null);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (!onHome) return;
      // Scroll-spy: highlight the section currently under the header
      let hit = '';
      SPY_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) hit = id;
      });
      setCurrent(hit);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onHome]);

  // Close the drawer on navigation, lock page scroll while it is open, Esc closes it
  useEffect(() => { setDrawer(false); }, [pathname]);
  useEffect(() => {
    if (!drawer) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setDrawer(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [drawer]);

  const go = (id) => (e) => {
    e.preventDefault();
    setDrawer(false);
    if (onHome) scrollToId(id);
    else navigate(`/ccl#${id}`);
  };

  const onLogoClick = (e) => {
    setDrawer(false);
    if (onHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isOn = (item) => (item.to ? pathname.startsWith(item.to) : onHome && current === item.id);
  const tab = drawer ? 0 : -1;

  return (
    <div className="ccl">
      <header className={`ccl-header ${scrolled ? 'is-scrolled' : ''} ${drawer ? 'is-drawer' : ''}`}>
        {/* Utility bar */}
        <div className="ccl-topbar">
          <div className="ccl-container ccl-topbar-inner">
            <Link to="/" className="ccl-topbar-group"><i className="fas fa-arrow-left" /> A Convince Group company</Link>
            <div className="ccl-topbar-info">
              <a href={`mailto:${CONTACT.email}`}><i className="fas fa-envelope" /> {CONTACT.email}</a>
              {CONTACT.phone && (
                <a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`}><i className="fas fa-phone" /> {CONTACT.phone}</a>
              )}
              <span><i className="fas fa-clock" /> {CONTACT.hours}</span>
              <span><i className="fas fa-location-dot" /> Rupnagar, Dhaka 1216</span>
              <span className="ccl-topbar-social">
                <a href="https://www.facebook.com/profile.php?id=61596872169422" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
                <a href="https://linkedin.com/company/convincegroup" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
              </span>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className="ccl-mainbar">
          <div className="ccl-container ccl-header-inner">
            <Link to="/ccl" className="ccl-brand" onClick={onLogoClick} aria-label="Convince Computer Ltd. home">
              <img src={IMG('ccl-logo.png')} alt="Convince Computer Ltd. logo" />
            </Link>

            <nav className="ccl-nav" aria-label="Convince Computer">
              {NAV.map((item) => (
                <div key={item.id} className={`ccl-nav-item ${item.menu ? 'has-menu' : ''}`}>
                  {item.to ? (
                    <Link to={item.to} className={`ccl-nav-link ${isOn(item) ? 'is-on' : ''}`}>{item.label}</Link>
                  ) : (
                    <a href={`/ccl#${item.id}`} onClick={go(item.id)} className={`ccl-nav-link ${isOn(item) ? 'is-on' : ''}`}>
                      {item.label} {item.menu && <i className="fas fa-chevron-down" />}
                    </a>
                  )}

                  {item.menu === 'products' && (
                    <div className="ccl-mega ccl-mega-products">
                      <div className="ccl-mega-grid">
                        {PRODUCTS.map((p) => (
                          <Link key={p.key} to={productPath(p.key)} className="ccl-mega-link">
                            <span className="ccl-mega-icon"><i className={`fas ${p.icon}`} /></span>
                            <span><b>{p.title}</b><small>{p.tag}</small></span>
                          </Link>
                        ))}
                      </div>
                      <a href="/ccl#products" onClick={go('products')} className="ccl-mega-foot">
                        Explore the full product suite <i className="fas fa-arrow-right" />
                      </a>
                    </div>
                  )}

                  {item.menu === 'services' && (
                    <div className="ccl-mega ccl-mega-services">
                      <div className="ccl-mega-grid">
                        {SERVICES.map((s) => (
                          <Link key={s.key} to={servicePath(s.key)} className="ccl-mega-link">
                            <span className="ccl-mega-icon"><i className={`fas ${s.icon}`} /></span>
                            <span><b>{s.title}</b><small>{s.promise}</small></span>
                          </Link>
                        ))}
                      </div>
                      <div className="ccl-mega-side">
                        <span className="ccl-mega-side-k">Not sure where to start?</span>
                        <p>Book a free consultation and we&rsquo;ll map the right solution for your business.</p>
                        <a href="/ccl#contact" onClick={go('contact')} className="ccl-btn ccl-btn-primary">Free consultation <i className="fas fa-arrow-right" /></a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="ccl-head-actions">
              <a href="/ccl#contact" onClick={go('contact')} className="ccl-btn ccl-btn-primary ccl-head-cta">
                Request a demo <i className="fas fa-arrow-right" />
              </a>
              <button
                type="button"
                className={`ccl-burger ${drawer ? 'is-open' : ''}`}
                onClick={() => setDrawer((d) => !d)}
                aria-label={drawer ? 'Close menu' : 'Open menu'}
                aria-expanded={drawer}
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`ccl-drawer-shade ${drawer ? 'is-open' : ''}`} onClick={() => setDrawer(false)} aria-hidden="true" />
      <aside className={`ccl-drawer ${drawer ? 'is-open' : ''}`} aria-hidden={!drawer}>
        <nav className="ccl-drawer-nav" aria-label="Convince Computer mobile">
          {NAV.map((item) => (
            <div key={item.id} className={`ccl-drawer-item ${mobileMenu === item.id ? 'is-open' : ''}`}>
              <div className="ccl-drawer-row">
                {item.to
                  ? <Link to={item.to} tabIndex={tab}>{item.label}</Link>
                  : <a href={`/ccl#${item.id}`} onClick={go(item.id)} tabIndex={tab}>{item.label}</a>}
                {item.menu && (
                  <button
                    type="button"
                    onClick={() => setMobileMenu(mobileMenu === item.id ? null : item.id)}
                    aria-label={`Show ${item.label}`}
                    aria-expanded={mobileMenu === item.id}
                    tabIndex={tab}
                  >
                    <i className="fas fa-chevron-down" />
                  </button>
                )}
              </div>
              {item.menu && (
                <div className="ccl-drawer-sub">
                  {(item.menu === 'products' ? PRODUCTS : SERVICES).map((x) => (
                    <Link key={x.key} to={item.menu === 'products' ? productPath(x.key) : servicePath(x.key)} tabIndex={tab}>
                      <i className={`fas ${x.icon}`} /> {x.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <a href="/ccl#contact" onClick={go('contact')} className="ccl-btn ccl-btn-primary ccl-btn-lg ccl-btn-block" tabIndex={tab}>
          Request a demo <i className="fas fa-arrow-right" />
        </a>
        <div className="ccl-drawer-info">
          <a href={`mailto:${CONTACT.email}`} tabIndex={tab}><i className="fas fa-envelope" /> {CONTACT.email}</a>
          <span><i className="fas fa-location-dot" /> {CONTACT.address}</span>
          <span><i className="fas fa-clock" /> {CONTACT.hours}</span>
          <Link to="/" tabIndex={tab}><i className="fas fa-arrow-left" /> Back to Convince Group</Link>
        </div>
      </aside>

      <main id="top">{children}</main>

      <CclChatDock />

      <footer className="ccl-footer">
        <div className="ccl-container ccl-footer-grid">
          {/* Brand + address */}
          <div className="ccl-footer-brand">
            <span className="ccl-footer-logo"><img src={IMG('ccl-logo.png')} alt="CCL logo" /></span>
            <div className="ccl-footer-about">Convince Computer Ltd. is a multifaceted IT solutions company of Convince Group, established in April 2000.</div>
            <ul className="ccl-footer-contact">
              <li><i className="fas fa-location-dot" /><span>{CONTACT.address}</span></li>
              <li><i className="fas fa-envelope" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              {CONTACT.phone && (
                <li><i className="fas fa-phone" /><a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`}>{CONTACT.phone}</a></li>
              )}
              <li><i className="fas fa-clock" /><span>{CONTACT.hours}</span></li>
              <li><i className="fas fa-globe" /><a href={CONTACT.website} target="_blank" rel="noopener noreferrer">{CONTACT.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a></li>
            </ul>
            <div className="ccl-social">
              <a href="https://www.facebook.com/profile.php?id=61596872169422" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
              <a href="https://linkedin.com/company/convincegroup" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
            </div>
          </div>

          <div className="ccl-footer-col">
            <h4>Products</h4>
            {PRODUCTS.slice(0, 5).map((p) => <Link key={p.key} to={productPath(p.key)}>{p.title}</Link>)}
            <Link to="/ccl#products" className="ccl-footer-more">All products <i className="fas fa-arrow-right" /></Link>
          </div>

          <div className="ccl-footer-col">
            <h4>Services</h4>
            {SERVICES.map((sv) => <Link key={sv.key} to={servicePath(sv.key)}>{sv.title}</Link>)}
          </div>

          {/* Google map */}
          <div className="ccl-footer-col ccl-footer-map">
            <h4>Find us</h4>
            <div className="ccl-footer-map-frame">
              <iframe title="Convince Computer Ltd. location" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="ccl-footer-more">Get directions <i className="fas fa-arrow-right" /></a>
          </div>
        </div>
        <div className="ccl-container ccl-footer-bottom">
          <span>© {new Date().getFullYear()} Convince Computer Ltd. All rights reserved.</span>
          <Link to="/">A member of Convince Group</Link>
        </div>
      </footer>
    </div>
  );
};

export default CclLayout;
