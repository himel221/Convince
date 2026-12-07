import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import CclLayout, { scrollToId } from './CclLayout.jsx';
import Marquee from '../../Marquee.jsx';
import {
  IMG, ABOUT, CLIENTS, CLIENT_SECTORS, CLIENT_COUNT, MANAGEMENT, PRODUCTS, SERVICES, productPath, servicePath,
} from './computerData.js';

// Detail pages opened from here show a "Back to About" button
const ABOUT_BACK = { from: '/ccl/about#about-ccl' };

const SECTIONS = [
  { id: 'about-ccl', label: 'About CCL' },
  { id: 'clients', label: 'Buyers' },
  { id: 'management', label: 'Management' },
];

const FACTS = [
  { value: 'April 2000', label: 'Established', icon: 'fa-calendar-check' },
  { value: 'RJSC, Dhaka', label: 'Registered limited company', icon: 'fa-building' },
  { value: '5 core products', label: 'ERP · HRM · Inventory · Accounts · HMS', icon: 'fa-layer-group' },
  { value: `${CLIENT_COUNT}`, label: 'Organisations served', icon: 'fa-handshake' },
];

const SKIP = new Set(['of', 'and', '&', 'the', 'for', 'ltd.', 'ltd', 'limited', 'inds.', 'ind.', 'md.', '–', '-']);
// First + last significant word: "Md. Mamun-Ur-Rashid" -> "MR", "University of Dhaka" -> "UD"
const initials = (name) => {
  const words = name
    .replace(/\(.*?\)/g, '')
    .split(/[\s-]+/)
    .filter((w) => w && !SKIP.has(w.toLowerCase()) && /^[A-Za-z]/.test(w));
  if (!words.length) return '';
  const first = words[0][0];
  return (words.length > 1 ? first + words[words.length - 1][0] : first).toUpperCase();
};

/* Short wordmark used until a client logo file is added */
const shortName = (name) => name.replace(/\s*\(.*?\)/g, '').replace(/\s+(Ltd\.?|Limited|Inds\.|Industries Ltd\.)$/i, '');

const ClientCard = ({ c, hidden }) => {
  const sector = CLIENT_SECTORS[c.sector];
  return (
    <li className="ccl-ab-logo-card" aria-hidden={hidden || undefined}>
      <div className={`ccl-ab-logo-box ${c.logoBg === 'dark' ? 'is-dark' : ''}`}>
        {c.logo
          ? <img src={IMG(`clients/${c.logo}`)} alt={hidden ? '' : `${c.name} logo`} loading="lazy" draggable="false" />
          : <span className="ccl-ab-wordmark">{shortName(c.name)}</span>}
      </div>
      <b className="ccl-ab-logo-name">{c.name}</b>
      {c.project
        ? <span className="ccl-ab-logo-project"><i className="fas fa-code" /> {c.project}</span>
        : <span className="ccl-ab-logo-sector"><i className={`fas ${sector.icon}`} /> {sector.name}</span>}
    </li>
  );
};

/* Two rows of client logos: first moves left to right, second right to left */
const CLIENT_ROWS = [
  { items: CLIENTS.slice(0, Math.ceil(CLIENTS.length / 2)), dir: 'ltr' },
  { items: CLIENTS.slice(Math.ceil(CLIENTS.length / 2)), dir: 'rtl' },
];

const Person = ({ p }) => {
  const [open, setOpen] = useState(false);
  return (
    <article className="ccl-ab-person ccl-reveal">
      <div className="ccl-ab-person-head">
        <span className="ccl-ab-avatar" aria-hidden="true">{initials(p.name)}</span>
        <div>
          <h3>{p.name}</h3>
          <span className="ccl-ab-role">{p.role}</span>
        </div>
      </div>
      {p.highlight && <span className="ccl-ab-badge"><i className="fas fa-rocket" /> {p.highlight}</span>}
      <p className="ccl-ab-bio">{p.bio[0]}</p>
      <div className={`ccl-ab-more ${open ? 'is-open' : ''}`}><div><p className="ccl-ab-bio">{p.bio[1]}</p></div></div>
      <ul className="ccl-ab-edu">
        {p.education.map((e) => <li key={e}><i className="fas fa-graduation-cap" /> {e}</li>)}
      </ul>
      <button type="button" className="ccl-ab-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? 'Show less' : 'Read full profile'} <i className={`fas fa-chevron-${open ? 'up' : 'down'}`} />
      </button>
    </article>
  );
};

const ComputerAbout = () => {
  const location = useLocation();
  const [current, setCurrent] = useState(SECTIONS[0].id);
  const md = MANAGEMENT.find((m) => m.featured);
  const team = MANAGEMENT.filter((m) => !m.featured);

  // Reveal-on-scroll
  useEffect(() => {
    const items = document.querySelectorAll('.ccl .ccl-reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Active tab in the sticky sub-menu
  useEffect(() => {
    const onScroll = () => {
      let hit = SECTIONS[0].id;
      SECTIONS.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 160) hit = s.id;
      });
      setCurrent(hit);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Links like /ccl/about#clients
  useEffect(() => {
    if (!location.hash) return undefined;
    const t = setTimeout(() => scrollToId(location.hash.slice(1)), 150);
    return () => clearTimeout(t);
  }, [location.hash, location.key]);

  const go = (id) => (e) => { e.preventDefault(); scrollToId(id); };

  return (
    <CclLayout>
      {/* ===== Hero ===== */}
      <section className="ccl-sub-hero ccl-ab-hero">
        <div className="ccl-hero-grid" aria-hidden="true" />
        <div className="ccl-hero-glow ccl-hero-glow-a" aria-hidden="true" />
        <div className="ccl-container">
          <nav className="ccl-crumbs" aria-label="Breadcrumb">
            <Link to="/ccl">Convince Computer</Link>
            <i className="fas fa-chevron-right" />
            <span aria-current="page">About Us</span>
          </nav>

          <div className="ccl-sub-hero-inner">
            <div className="ccl-sub-hero-copy">
              <span className="ccl-slide-tag">About Us</span>
              <h1 className="ccl-sub-title">About Convince <span className="ccl-grad-text">Computer Ltd.</span></h1>
              <div className="ccl-sub-lead">
                A multifaceted IT solutions company, established in April 2000, enabling businesses to leverage
                leading-edge technology for a sustainable competitive advantage.
              </div>
              <div className="ccl-hero-actions">
                <a href="#clients" onClick={go('clients')} className="ccl-btn ccl-btn-primary ccl-btn-lg">
                  Our clients <i className="fas fa-arrow-down" />
                </a>
                <a href="#management" onClick={go('management')} className="ccl-btn ccl-btn-ghost ccl-btn-lg">
                  Management team
                </a>
              </div>
            </div>
            <div className="ccl-sub-hero-media ccl-ab-hero-media">
              <img src={IMG('ccl-hero-team.jpg')} alt="Software team at work" />
              <div className="ccl-ab-hero-card">
                <span className="ccl-ab-hero-card-k">Since</span>
                <b>April 2000</b>
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Key facts ===== */}
      <div className="ccl-container">
        <div className="ccl-ab-facts">
          {FACTS.map((f) => (
            <div key={f.label} className="ccl-ab-fact">
              <span className="ccl-ab-fact-icon"><i className={`fas ${f.icon}`} /></span>
              <div>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== Sticky sub-menu ===== */}
      <nav className="ccl-ab-subnav" aria-label="About sections">
        <div className="ccl-container ccl-ab-subnav-inner">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={go(s.id)} className={current === s.id ? 'is-on' : ''}>{s.label}</a>
          ))}
        </div>
      </nav>

      {/* ===== About CCL ===== */}
      <section id="about-ccl" className="ccl-section ccl-ab-section">
        <div className="ccl-container">
          <div className="ccl-ab-intro">
            <div className="ccl-reveal">
              <span className="ccl-eyebrow">01 — About CCL</span>
              <h2 className="ccl-h2">Converting business needs into usable solutions.</h2>
              {ABOUT.story.map((t) => <p key={t.slice(0, 20)} className="ccl-ab-text">{t}</p>)}
            </div>

            <div className="ccl-ab-vm">
              <div className="ccl-ab-vm-card is-dark ccl-reveal">
                <span className="ccl-ab-vm-icon"><i className="fas fa-eye" /></span>
                <h3>Our Vision</h3>
                <p>{ABOUT.vision}</p>
              </div>
              <div className="ccl-ab-vm-card ccl-reveal">
                <span className="ccl-ab-vm-icon"><i className="fas fa-bullseye" /></span>
                <h3>Our Mission</h3>
                <p>{ABOUT.mission}</p>
                <ul>
                  {ABOUT.missionPoints.map((m) => <li key={m}><i className="fas fa-check" /> {m}</li>)}
                </ul>
              </div>
            </div>
          </div>

          {/* What we do */}
          <div className="ccl-ab-do">
            <div className="ccl-ab-do-col ccl-reveal">
              <div className="ccl-ab-do-head"><span className="ccl-svc-label">Our services</span></div>
              {SERVICES.map((s) => (
                <Link key={s.key} to={servicePath(s.key)} state={ABOUT_BACK} className="ccl-ab-do-link">
                  <span className="ccl-mega-icon"><i className={`fas ${s.icon}`} /></span>
                  <span><b>{s.title}</b><small>{s.promise}</small></span>
                  <i className="fas fa-arrow-right" />
                </Link>
              ))}
            </div>
            <div className="ccl-ab-do-col ccl-reveal">
              <div className="ccl-ab-do-head"><span className="ccl-svc-label">Core products</span></div>
              {PRODUCTS.slice(0, 5).map((p) => (
                <Link key={p.key} to={productPath(p.key)} state={ABOUT_BACK} className="ccl-ab-do-link">
                  <span className="ccl-mega-icon"><i className={`fas ${p.icon}`} /></span>
                  <span><b>{p.title}</b><small>{p.desc}</small></span>
                  <i className="fas fa-arrow-right" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Buyers / clients ===== */}
      <section id="clients" className="ccl-section ccl-section-tint ccl-ab-section">
        <div className="ccl-container">
          <div className="ccl-head ccl-head-split ccl-reveal">
            <div>
              <span className="ccl-eyebrow">02 — Buyers</span>
              <h2 className="ccl-h2">Trusted by leading <span className="ccl-h2-accent">organisations.</span></h2>
            </div>
            <div className="ccl-sub">
              {CLIENT_COUNT} organisations across banking, government, defence, education and manufacturing
              rely on CCL software and services.
            </div>
          </div>

        </div>

        <div className="ccl-ab-marquee" aria-label="Client logos">
          {CLIENT_ROWS.map((row) => (
            <Marquee key={row.dir} as="ul" wrapClassName="ccl-mq" className={`ccl-ab-marquee-row is-${row.dir}`} trackClassName="ccl-ab-marquee-track" direction={row.dir} duration={70} label="Client logos">
                {[0, 1].flatMap((copy) => row.items.map((c) => <ClientCard key={`${copy}-${c.slug}`} c={c} hidden={copy === 1} />))}
              </Marquee>
          ))}
        </div>

        <div className="ccl-container">
          <ul className="ccl-ab-sectors">
            {Object.entries(CLIENT_SECTORS).map(([k, sec]) => (
              <li key={k}><i className={`fas ${sec.icon}`} /> {sec.name} <em>{CLIENTS.filter((c) => c.sector === k).length}</em></li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Management ===== */}
      <section id="management" className="ccl-section ccl-ab-section">
        <div className="ccl-container">
          <div className="ccl-head ccl-head-split ccl-reveal">
            <div>
              <span className="ccl-eyebrow">03 — Management</span>
              <h2 className="ccl-h2">Leadership built on <span className="ccl-h2-accent">experience.</span></h2>
            </div>
            <div className="ccl-sub">Engineers and managers who have rolled out well over a hundred projects across banking, government and industry.</div>
          </div>

          {md && (
            <article className="ccl-ab-md ccl-reveal">
              <div className="ccl-ab-md-photo">
                <img src={IMG(md.photo)} alt={md.name} loading="lazy" />
              </div>
              <div className="ccl-ab-md-body">
                <span className="ccl-ab-role">{md.role}</span>
                <h3>{md.name}</h3>
                {md.bio.map((t) => <p key={t.slice(0, 20)} className="ccl-ab-bio">{t}</p>)}
                <ul className="ccl-ab-edu">
                  {md.education.map((e) => <li key={e}><i className="fas fa-graduation-cap" /> {e}</li>)}
                </ul>
                <div className="ccl-ab-positions">
                  {md.positions.map((g) => (
                    <div key={g.title}>
                      <span className="ccl-svc-label">{g.title}</span>
                      <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          )}

          <div className="ccl-ab-team">
            {team.map((p) => <Person key={p.name} p={p} />)}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="ccl-ab-cta">
        <div className="ccl-container ccl-ab-cta-inner">
          <div>
            <h2>Let&rsquo;s build what your business runs on.</h2>
            <p>Talk to our team about ERP, software, web, QA or consultancy.</p>
          </div>
          <div className="ccl-ab-cta-actions">
            <Link to="/ccl#contact" className="ccl-btn ccl-btn-primary ccl-btn-lg">Request a demo <i className="fas fa-arrow-right" /></Link>
            <Link to="/ccl#products" className="ccl-btn ccl-btn-ghost ccl-btn-lg">Explore products</Link>
          </div>
        </div>
      </section>
    </CclLayout>
  );
};

export default ComputerAbout;
