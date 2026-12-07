import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import CclLayout, { ProductCover, TechLogo, ServiceArt, scrollToId } from './CclLayout.jsx';
import { IMG, CONTACT, TECH, TECH_BY_KEY, PRODUCTS, SERVICES, ENGAGEMENTS, GROUP, projectsFor, productPath, techPath, servicePath } from './computerData.js';
import Marquee from '../../Marquee.jsx';

/* Figures from the CCL company profile */
const STATS = [
  { value: 25, suffix: '+', label: 'Years of IT solutions', sub: 'Since April 2000' },
  { value: 30, suffix: '+', label: 'Clients served', sub: 'Banks · Government · RMG' },
  { value: 20000, suffix: '+', label: 'Hours of QA experience', sub: 'External QA projects' },
  { value: 5, suffix: '', label: 'Core products', sub: 'ERP · HRM · Inventory · Accounts · HMS' },
];

/* Why choose CCL (from the company profile) */
const WHY = [
  { title: 'Technology expertise + domain knowledge', desc: 'A powerful combination that converts real business needs into usable solutions.' },
  { title: 'Quality that fits your needs', desc: 'Not just bug-free and cost-effective software, but a solution that serves your needs accurately.' },
  { title: 'Modular, at your own pace', desc: 'Implement one or more ERP modules without buying the whole package, and add more when you need them.' },
  { title: '20,000+ hours of QA experience', desc: 'A dedicated QA team that finds a system’s weak points before your users do.' },
  { title: 'On time, within budget', desc: 'Researched, frequently exercised project management pathways that get it right the first time.' },
  { title: 'Shared ownership', desc: 'Our project managers work hand-in-glove with your team from kick-off to sign-off.' },
];

/* Hero slides: each slide = one picture + one message */
const HERO_SLIDES = [
  {
    img: 'ccl-hero-erp.jpg',
    kicker: 'ERP Solutions',
    title: 'Every department on',
    accent: 'one database.',
    text: 'Convince ERP integrates sales, materials, manufacturing, finance and HR into a single architecture, so you enter data once and act on accurate reports.',
    cta: { label: 'Explore products', id: 'products' },
  },
  {
    img: 'ccl-hero-people.jpg',
    kicker: 'Convince HRM Pro',
    title: 'HR & payroll,',
    accent: 'accurate and fast.',
    text: 'Employee database, payroll, recruitment, training, working time and benefits, with performance reviews and statistics built in.',
    cta: { label: 'See HRM Pro', to: '/ccl/product/hrm' },
  },
  {
    img: 'ccl-hero-code.jpg',
    kicker: 'Software Solutions',
    title: 'Bespoke software,',
    accent: 'built around you.',
    text: 'From order management systems to specialist research applications, custom-tailored across a broad range of platforms.',
    cta: { label: 'Software Solutions', to: '/ccl/service/custom' },
  },
  {
    img: 'ccl-hero-cloud.jpg',
    kicker: 'Web & Internet Solutions',
    title: 'From a web page to',
    accent: 'full e-business.',
    text: 'Internet strategy, creative design and database-driven web applications tailored to your corporate vision.',
    cta: { label: 'Web Solutions', to: '/ccl/service/web' },
  },
  {
    img: 'ccl-hero-team.jpg',
    kicker: 'QA Testing',
    title: 'Complete quality',
    accent: 'assurance.',
    text: 'A QA team with over 20,000 hours of external experience, finding weak points before your users do.',
    cta: { label: 'QA Testing', to: '/ccl/service/qa' },
  },
  {
    img: 'ccl-process.jpg',
    kicker: 'Consultancy',
    title: 'On time, within budget,',
    accent: 'right first time.',
    text: 'Project management drawn from a wealth of domain experience, guiding every implementation through to go-live.',
    cta: { label: 'Talk to a consultant', id: 'contact' },
  },
];
const SLIDE_MS = 6500;

/* Delivery lifecycle (accordion) */
const DELIVERY = [
  { title: 'Discovery & requirements', desc: 'Workshops with your leadership and key users to map processes, pain points, reports and approvals before any code is written.', out: 'Requirement document' },
  { title: 'Solution design', desc: 'Architecture, data model and clickable prototypes, signed off with you so everyone agrees on what will be delivered.', out: 'Blueprint & prototype' },
  { title: 'Configuration & development', desc: 'Agile sprints with a working demo every iteration. You see progress early and can change priorities as you learn.', out: 'Working software every sprint' },
  { title: 'Data migration & testing', desc: 'Employee, item and opening-balance data moved across and verified, followed by user acceptance testing with your team.', out: 'UAT sign-off' },
  { title: 'Training & go-live', desc: 'Role-based training, a parallel run where needed and a carefully planned cut-over with our engineers on site.', out: 'Live system' },
  { title: 'Support & improvement', desc: 'Helpdesk, updates and regular health checks, plus new features as your business grows.', out: 'Health reports & roadmap' },
];

/* Sectors served (from the client list in the company profile) */
const INDUSTRIES = [
  { icon: 'fa-shirt', title: 'Garments & Textiles', desc: 'ERP, HR and payroll for RMG, dyeing and accessories manufacturers.' },
  { icon: 'fa-building-columns', title: 'Banking & Finance', desc: 'Software and QA for banks including Citibank N.A., Standard Bank and UCBL.' },
  { icon: 'fa-landmark', title: 'Government & Defence', desc: 'Solutions for Bangladesh Police, ISPR, NDC and DSCSC.' },
  { icon: 'fa-graduation-cap', title: 'Education & Research', desc: 'Systems for the University of Dhaka, Bangladesh University and CPD.' },
  { icon: 'fa-hospital', title: 'Healthcare', desc: 'Hospital management and diagnostic software.' },
  { icon: 'fa-briefcase', title: 'Corporate & Associations', desc: 'Enterprise solutions for WALTON, Savar Group, BGAPMEA and more.' },
];

const FAQS = [
  { q: 'Can we buy individual ERP modules?', a: 'Yes. Convince ERP has a modular frame, so you can implement one or more modules without buying the whole package and integrate new modules when you need them.' },
  { q: 'Can Convince ERP run on our own servers?', a: 'Yes. All departments run off a single database that can be installed on your own servers or in a hosted environment, completely and safely.' },
  { q: 'Is the payroll compliant with Bangladesh labour law?', a: 'Overtime, leave, attendance bonus, gratuity, provident fund and tax rules are configured for Bangladesh, and we update them when regulations change.' },
  { q: 'Do you offer QA testing as a separate service?', a: 'Yes. Our QA professionals have over 20,000 hours of external QA experience and provide complete quality assurance, including automated testing with TestComplete.' },
  { q: 'How long does an implementation take?', a: 'Convince ERP can be installed in quick time. The schedule depends on the modules and the size of your organisation, and you get a clear project plan after the assessment stage.' },
  { q: 'Who manages our project?', a: 'A CCL project manager, drawing on experience from similar projects, works hand-in-glove with your project team from kick-off to customer sign-off.' },
];

/* Two marquee rows of technology logos */
const TECH_ROWS = [
  { items: TECH.slice(0, Math.ceil(TECH.length / 2)), dir: 'ltr' },
  { items: TECH.slice(Math.ceil(TECH.length / 2)), dir: 'rtl' },
];
const COPIES = 4; // enough copies to cover very wide screens without gaps

const CountUp = ({ end, suffix }) => {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setVal(end); return undefined; }
    let raf;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min((t - start) / 1400, 1);
        setVal(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [end]);

  return <span ref={ref}>{val.toLocaleString('en-US')}{suffix}</span>;
};

/* ---------- Services: shared text block ---------- */
const ServiceText = ({ s, i, onDiscuss }) => (
  <>
    <span className="ccl-zz-index">{String(i + 1).padStart(2, '0')} <em>/ {String(SERVICES.length).padStart(2, '0')}</em></span>
    <span className="ccl-svc-kicker"><i className={`fas ${s.icon}`} /> {s.title}</span>
    <h3 className="ccl-zz-title">{s.promise}</h3>
    <div className="ccl-zz-desc">{s.desc}</div>

    <div className="ccl-svc-label">What&rsquo;s included</div>
    <ul className="ccl-zz-list">
      {s.includes.map((it) => <li key={it}><i className="fas fa-check" />{it}</li>)}
    </ul>

    <div className="ccl-svc-label">You receive</div>
    <div className="ccl-zz-deliv">
      {s.deliverables.map((d, k) => <span key={d}><b>{String(k + 1).padStart(2, '0')}</b>{d}</span>)}
    </div>

    {s.stack.length > 0 && (
      <>
        <div className="ccl-svc-label">Typical stack</div>
        <div className="ccl-zz-stack">
          {s.stack.map((k) => (
            <Link key={k} to={techPath(k)} className="ccl-zz-chip">
              <TechLogo tech={TECH_BY_KEY[k]} size="xs" /> {TECH_BY_KEY[k].name}
            </Link>
          ))}
        </div>
      </>
    )}

    <div className="ccl-zz-actions">
      <Link to={servicePath(s.key)} className="ccl-btn ccl-btn-primary">
        View details <i className="fas fa-arrow-right" />
      </Link>
      <a href="#contact" className="ccl-btn ccl-btn-outline" onClick={onDiscuss}>Discuss a project</a>
    </div>
  </>
);

/* Laptop/desktop: pinned, scroll-driven services. Phones/tablets use the tab view. */
const PIN_QUERY = '(min-width: 961px) and (min-height: 640px)';
const usePinnedServices = () => {
  const get = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(PIN_QUERY).matches;
  const [on, setOn] = useState(get);
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia(PIN_QUERY);
    const onChange = () => setOn(mq.matches);
    if (mq.addEventListener) mq.addEventListener('change', onChange); else mq.addListener(onChange);
    return () => { if (mq.removeEventListener) mq.removeEventListener('change', onChange); else mq.removeListener(onChange); };
  }, []);
  return on;
};

/* Pinned services: the frame sticks in place and scrolling swaps the service inside it */
const PIN_STEP_VH = 80; // scroll distance per service, in viewport heights

const PinnedServices = ({ onDiscuss }) => {
  const wrapRef = useRef(null);
  const [idx, setIdx] = useState(0);
  const total = SERVICES.length;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = el.offsetHeight - window.innerHeight;
      const p = range > 0 ? Math.min(Math.max(-rect.top / range, 0), 0.9999) : 0;
      setIdx(Math.floor(p * total));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [total]);

  // Jump to the middle of a service's scroll segment
  const jumpTo = (i) => {
    const el = wrapRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / total) * range, behavior: 'smooth' });
  };

  return (
    <div ref={wrapRef} className="ccl-pin" style={{ height: `calc(100vh + ${(total - 1) * PIN_STEP_VH}vh)` }}>
      <div className="ccl-pin-frame">
        <div className="ccl-pin-stage">
          {SERVICES.map((s, i) => {
            const state = i === idx ? 'is-active' : i < idx ? 'is-past' : 'is-next';
            return (
              <article
                key={s.key}
                className={`ccl-pin-row ${state} ${i % 2 ? 'is-flipped' : ''}`}
                aria-hidden={i !== idx}
              >
                <div className="ccl-pin-media"><ServiceArt service={s} index={i} /></div>
                <div className="ccl-pin-text">
                  <ServiceText s={s} i={i} onDiscuss={onDiscuss} />
                </div>
              </article>
            );
          })}
        </div>

        <div className="ccl-pin-progress" role="tablist" aria-label="Services">
          {SERVICES.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`ccl-pin-step ${i === idx ? 'is-active' : ''} ${i < idx ? 'is-done' : ''}`}
              onClick={() => jumpTo(i)}
            >
              <span className="ccl-pin-step-bar"><span /></span>
              <span className="ccl-pin-step-label"><b>{String(i + 1).padStart(2, '0')}</b> {s.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Computer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' });
  const touchX = useRef(null);
  const n = PRODUCTS.length;

  // Hero picture slider
  const [slide, setSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const heroTouch = useRef(null);
  const [openStep, setOpenStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [svc, setSvc] = useState(0);
  const pinServices = usePinnedServices();

  useEffect(() => {
    if (heroPaused) return undefined;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const id = setTimeout(() => setSlide((x) => (x + 1) % HERO_SLIDES.length), SLIDE_MS);
    return () => clearTimeout(id);
  }, [slide, heroPaused]);

  const onHeroTouchStart = (e) => { heroTouch.current = e.touches[0].clientX; };
  const onHeroTouchEnd = (e) => {
    if (heroTouch.current == null) return;
    const dx = e.changedTouches[0].clientX - heroTouch.current;
    const total = HERO_SLIDES.length;
    if (Math.abs(dx) > 40) setSlide((x) => (dx < 0 ? (x + 1) % total : (x - 1 + total) % total));
    heroTouch.current = null;
  };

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

  // Support links like /computer#contact (runs after the global scroll-to-top)
  useEffect(() => {
    if (!location.hash) return undefined;
    const t = setTimeout(() => scrollToId(location.hash.slice(1)), 150);
    return () => clearTimeout(t);
  }, [location.hash, location.key]);

  // Slider
  const next = useCallback(() => setActive((a) => (a + 1) % n), [n]);
  const prev = useCallback(() => setActive((a) => (a - 1 + n) % n), [n]);

  useEffect(() => {
    if (paused) return undefined;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const id = setInterval(next, 4200);
    return () => clearInterval(id);
  }, [paused, next]);

  const offsetOf = (i) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const openProduct = (p) => navigate(productPath(p.key), { state: { from: '/ccl#products' } });

  const onCardClick = (i) => {
    if (offsetOf(i) === 0) openProduct(PRODUCTS[i]);
    else setActive(i);
  };

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    touchX.current = null;
  };

  const goTo = (id) => (e) => { e.preventDefault(); scrollToId(id); };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}${form.company ? ' (' + form.company + ')' : ''}`);
    const body = encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:info@convincebd.com?subject=${subject}&body=${body}`;
  };

  return (
    <CclLayout>
      {/* ===== Hero: multi-picture slider ===== */}
      <section
        className="ccl-hx"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        onTouchStart={onHeroTouchStart}
        onTouchEnd={onHeroTouchEnd}
        aria-roledescription="carousel"
        aria-label="Convince Computer highlights"
      >
        <div className="ccl-hx-media" aria-hidden="true">
          {HERO_SLIDES.map((s, i) => (
            <img
              key={s.img}
              src={IMG(s.img)}
              alt=""
              className={`ccl-hx-img ${i === slide ? 'is-active' : ''}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              draggable="false"
            />
          ))}
        </div>
        <div className="ccl-hx-shade" aria-hidden="true" />
        <div className="ccl-hero-grid ccl-hx-grid" aria-hidden="true" />

        <div className="ccl-container ccl-hx-inner">
          <div className="ccl-hx-copy" key={slide} aria-live="polite">
            <span className="ccl-pill"><span className="ccl-pill-dot" />{HERO_SLIDES[slide].kicker}</span>
            <h1 className="ccl-hx-title">
              {HERO_SLIDES[slide].title} <span className="ccl-grad-text">{HERO_SLIDES[slide].accent}</span>
            </h1>
            <p className="ccl-hx-lead">{HERO_SLIDES[slide].text}</p>
            <div className="ccl-hx-actions">
              {HERO_SLIDES[slide].cta.to ? (
                <Link to={HERO_SLIDES[slide].cta.to} className="ccl-btn ccl-btn-primary ccl-btn-lg">
                  {HERO_SLIDES[slide].cta.label} <i className="fas fa-arrow-right" />
                </Link>
              ) : (
                <a href={`#${HERO_SLIDES[slide].cta.id}`} className="ccl-btn ccl-btn-primary ccl-btn-lg" onClick={goTo(HERO_SLIDES[slide].cta.id)}>
                  {HERO_SLIDES[slide].cta.label} <i className="fas fa-arrow-right" />
                </a>
              )}
              <a href="#contact" className="ccl-btn ccl-btn-ghost ccl-btn-lg" onClick={goTo('contact')}>
                Talk to an expert
              </a>
            </div>
          </div>
        </div>

        <div className="ccl-hx-foot">
          <div className="ccl-container ccl-hx-foot-inner">
            <div className="ccl-hx-since">
              <b>Since 2000</b>
              <span>A Convince Group company</span>
            </div>
            <div className="ccl-hx-group">
              <span className="ccl-trust-label">Powering operations across Convince Group</span>
              <div className="ccl-trust-items">
                {GROUP.map((g) => (
                  <Link key={g.to} to={g.to} className="ccl-trust-item">
                    <i className={`fas ${g.icon}`} /> {g.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Stats ===== */}
      <section className="ccl-stats">
        <div className="ccl-container ccl-stats-grid">
          {STATS.map((s, i) => (
            <div key={s.label} className="ccl-stat ccl-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="ccl-stat-num"><CountUp end={s.value} suffix={s.suffix} /></div>
              <div className="ccl-stat-label">{s.label}</div>
              <div className="ccl-stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Products: cinematic slider ===== */}
      <section id="products" className="ccl-section ccl-showcase">
        <div className="ccl-container">
          <div className="ccl-head ccl-head-center ccl-reveal">
            <span className="ccl-eyebrow ccl-eyebrow-light">01 — Products</span>
            <h2 className="ccl-h2">One suite. Every department connected.</h2>
            <div className="ccl-sub">Tap any product to see what it does, its key features and the technology behind it.</div>
          </div>
        </div>

        <div
          className="ccl-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Products"
          tabIndex={0}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'Enter') openProduct(PRODUCTS[active]);
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {PRODUCTS.map((p, i) => {
            const off = offsetOf(i);
            const abs = Math.abs(off);
            return (
              <article
                key={p.key}
                className={`ccl-slide ${off === 0 ? 'is-center' : ''}`}
                data-pos={abs > 2 ? 'hidden' : abs}
                style={{ '--off': off, zIndex: 10 - abs }}
                onClick={() => onCardClick(i)}
                aria-hidden={abs > 2}
                aria-label={`${p.title}${off === 0 ? ' — open details' : ''}`}
              >
                <ProductCover product={p} />
                <div className="ccl-slide-shade" />
                <div className="ccl-slide-info">
                  <span className="ccl-slide-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <div className="ccl-slide-desc">{p.desc}</div>
                  <span className="ccl-slide-cta">View details <i className="fas fa-arrow-right" /></span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="ccl-container ccl-stage-controls">
          <button type="button" className="ccl-round-btn" onClick={prev} aria-label="Previous product"><i className="fas fa-chevron-left" /></button>
          <div className="ccl-stage-dots">
            {PRODUCTS.map((p, i) => (
              <button
                key={p.key}
                type="button"
                className={i === active ? 'is-active' : ''}
                onClick={() => setActive(i)}
                aria-label={`Show ${p.title}`}
              />
            ))}
          </div>
          <button type="button" className="ccl-round-btn" onClick={next} aria-label="Next product"><i className="fas fa-chevron-right" /></button>
        </div>
      </section>

      {/* ===== Services: alternating rows, sticky picture ===== */}
      <section id="services" className="ccl-section ccl-svc-section">
        <div className="ccl-svc-bg" aria-hidden="true" />
        <div className="ccl-container">
          <div className="ccl-head ccl-head-split ccl-reveal">
            <div>
              <span className="ccl-eyebrow">02 — Services</span>
              <h2 className="ccl-h2">From idea to production, <span className="ccl-h2-accent">under one roof.</span></h2>
            </div>
            <div className="ccl-sub">Beyond our products, we design, build and run custom technology for organisations that need something made for them.</div>
          </div>

          {pinServices ? (
            <PinnedServices onDiscuss={goTo('contact')} />
          ) : (
            <>
          <div className="ccl-svc-tabs" role="tablist" aria-label="Services">
            {SERVICES.map((s, i) => (
              <button
                key={s.key}
                type="button"
                role="tab"
                id={`svc-tab-${s.key}`}
                aria-selected={i === svc}
                aria-controls="svc-panel"
                className={`ccl-svc-tab ${i === svc ? 'is-active' : ''}`}
                onClick={() => setSvc(i)}
              >
                <span className="ccl-svc-tab-icon"><i className={`fas ${s.icon}`} /></span>
                <span className="ccl-svc-tab-title">{s.title}</span>
              </button>
            ))}
          </div>

          <div
            key={SERVICES[svc].key}
            id="svc-panel"
            role="tabpanel"
            aria-labelledby={`svc-tab-${SERVICES[svc].key}`}
            className="ccl-svc-panel"
          >
            <div className="ccl-svc-panel-media"><ServiceArt service={SERVICES[svc]} index={svc} /></div>
            <div className="ccl-svc-panel-text"><ServiceText s={SERVICES[svc]} i={svc} onDiscuss={goTo('contact')} /></div>
          </div>
            </>
          )}

{/* Engagement models */}
          <div className="ccl-engage">
            <div className="ccl-engage-head ccl-reveal">
              <span className="ccl-svc-label">How we can work together</span>
            </div>
            <div className="ccl-engage-grid">
              {ENGAGEMENTS.map((m, i) => (
                <div key={m.title} className="ccl-engage-card ccl-reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                  <span className="ccl-engage-icon"><i className={`fas ${m.icon}`} /></span>
                  <div>
                    <div className="ccl-engage-title">{m.title}</div>
                    <div className="ccl-engage-fit">{m.fit}</div>
                    <div className="ccl-engage-desc">{m.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

{/* ===== Why CCL ===== */}
      <section id="why" className="ccl-section ccl-why">
        <div className="ccl-container ccl-why-inner">
          <div className="ccl-why-left ccl-reveal">
            <span className="ccl-eyebrow ccl-eyebrow-light">03 — Why Choose CCL</span>
            <h2 className="ccl-h2">Technology expertise, backed by domain knowledge.</h2>
            <div className="ccl-sub">
              Since April 2000, we have helped banks, government institutions, universities and manufacturers
              convert business needs into reliable, usable solutions.
            </div>
            <Link to="/ccl/about" className="ccl-btn ccl-btn-ghost ccl-why-more">
              About CCL <i className="fas fa-arrow-right" />
            </Link>
            <div className="ccl-why-badge">
              <span className="ccl-why-badge-num">2000</span>
              <span className="ccl-why-badge-txt">Delivering IT<br />solutions since</span>
            </div>
          </div>
          <div className="ccl-why-list">
            {WHY.map((w, i) => (
              <div key={w.title} className="ccl-why-item ccl-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="ccl-why-idx">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{w.title}</h3>
                  <div className="ccl-why-desc">{w.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Delivery lifecycle (accordion) ===== */}
      <section id="process" className="ccl-section">
        <div className="ccl-container ccl-life">
          <div className="ccl-life-side ccl-reveal">
            <span className="ccl-eyebrow">04 — How We Work</span>
            <h2 className="ccl-h2">A clear path from first call to go-live.</h2>
            <div className="ccl-sub">Six stages, one accountable team. You always know what is happening, what comes next and what you will receive.</div>
            <div className="ccl-life-photo">
              <img src={IMG('ccl-process.jpg')} alt="Project team mapping requirements on a whiteboard" loading="lazy" />
              <span className="ccl-life-badge"><i className="fas fa-user-check" /> One dedicated project manager</span>
            </div>
          </div>

          <ol className="ccl-life-list">
            {DELIVERY.map((d, i) => {
              const open = openStep === i;
              return (
                <li key={d.title} className={`ccl-life-item ${open ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="ccl-life-q"
                    onClick={() => setOpenStep(open ? -1 : i)}
                    aria-expanded={open}
                  >
                    <span className="ccl-life-n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="ccl-life-t">{d.title}</span>
                    <span className="ccl-life-plus" aria-hidden="true" />
                  </button>
                  <div className="ccl-life-a">
                    <div>
                      <p>{d.desc}</p>
                      <span className="ccl-life-out"><i className="fas fa-box-open" /> You receive: <b>{d.out}</b></span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ===== Industries ===== */}
      <section id="industries" className="ccl-section ccl-section-tint">
        <div className="ccl-container">
          <div className="ccl-head ccl-head-center ccl-reveal">
            <span className="ccl-eyebrow">05 — Industries</span>
            <h2 className="ccl-h2">Trusted where operations are complex.</h2>
            <div className="ccl-sub">Our products and teams understand the processes, reports and regulations of the sectors we serve.</div>
          </div>
          <div className="ccl-ind">
            {INDUSTRIES.map((ind, i) => (
              <div key={ind.title} className="ccl-ind-card ccl-reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="ccl-ind-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="ccl-ind-icon"><i className={`fas ${ind.icon}`} /></span>
                <h3>{ind.title}</h3>
                <p>{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Technologies: two opposite-direction marquee rows ===== */}
      <section id="tech" className="ccl-section ccl-tech-section">
        <div className="ccl-container">
          <div className="ccl-head ccl-head-center ccl-reveal">
            <span className="ccl-eyebrow">06 — Technologies</span>
            <h2 className="ccl-h2">Technologies we work with.</h2>
            <div className="ccl-sub">Click any technology to see the projects we have built with it.</div>
          </div>
        </div>

        <div className="ccl-tech-rows">
          {TECH_ROWS.map((row) => (
            <Marquee key={row.dir} wrapClassName="ccl-mq" className={`ccl-tech-row ccl-tech-row-${row.dir}`} trackClassName="ccl-tech-track" direction={row.dir} duration={45} copies={COPIES} label="Technologies">
                {Array.from({ length: COPIES }).flatMap((_, c) => row.items.map((t) => {
                  const count = projectsFor(t.key).length;
                  const dup = c > 0;
                  return (
                    <Link
                      key={`${c}-${t.key}`}
                      to={techPath(t.key)}
                      className="ccl-tech-tile"
                      aria-hidden={dup || undefined}
                      tabIndex={dup ? -1 : undefined}
                      title={`${t.name} — ${count} project${count === 1 ? '' : 's'}`}
                    >
                      <TechLogo tech={t} />
                      <span className="ccl-tech-name">{t.name}</span>
                      {count > 0 && <span className="ccl-tech-count">{count}</span>}
                    </Link>
                  );
                }))}
              </Marquee>
          ))}
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="ccl-section ccl-faq-section">
        <div className="ccl-container ccl-faq">
          <div className="ccl-faq-side ccl-reveal">
            <span className="ccl-eyebrow">07 — FAQ</span>
            <h2 className="ccl-h2">Questions we hear often.</h2>
            <div className="ccl-sub">Can&rsquo;t find what you are looking for? Our team is happy to help.</div>
            <a href="#contact" className="ccl-btn ccl-btn-primary" onClick={goTo('contact')}>
              Ask a question <i className="fas fa-arrow-right" />
            </a>
          </div>
          <div className="ccl-faq-list">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={`ccl-faq-item ${open ? 'is-open' : ''}`}>
                  <button type="button" className="ccl-faq-q" onClick={() => setOpenFaq(open ? -1 : i)} aria-expanded={open}>
                    <span>{f.q}</span>
                    <span className="ccl-life-plus" aria-hidden="true" />
                  </button>
                  <div className="ccl-faq-a"><div><p>{f.a}</p></div></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="ccl-section ccl-contact">
        <div className="ccl-container ccl-contact-inner">
          <div className="ccl-contact-copy ccl-reveal">
            <span className="ccl-eyebrow ccl-eyebrow-light">08 — Contact</span>
            <h2 className="ccl-h2">Let&rsquo;s build what your business runs on.</h2>
            <div className="ccl-sub">Tell us about your project and our team will get back to you within one business day with next steps or a live demo.</div>
            <div className="ccl-contact-list">
              <div><i className="fas fa-location-dot" /><span>Plot 68-71, Block K, Road 4, Rupnagar C/A,<br />Dhaka 1216, Bangladesh</span></div>
              <div><i className="fas fa-envelope" /><a href="mailto:info@convincebd.com">info@convincebd.com</a></div>
              <div><i className="fas fa-globe" /><a href="https://www.convincebd.com/" target="_blank" rel="noopener noreferrer">www.convincebd.com</a></div>
              <div><i className="fas fa-clock" /><span>{CONTACT.hours}</span></div>
            </div>
          </div>

          <form className="ccl-form ccl-reveal" onSubmit={onSubmit}>
            <div className="ccl-form-row">
              <label>
                <span>Full name</span>
                <input name="name" value={form.name} onChange={onChange} required placeholder="Your name" />
              </label>
              <label>
                <span>Company</span>
                <input name="company" value={form.company} onChange={onChange} placeholder="Company name" />
              </label>
            </div>
            <label>
              <span>Work email</span>
              <input type="email" name="email" value={form.email} onChange={onChange} required placeholder="you@company.com" />
            </label>
            <label>
              <span>How can we help?</span>
              <textarea name="message" value={form.message} onChange={onChange} required rows={4} placeholder="ERP rollout, payroll automation, a custom app…" />
            </label>
            <button type="submit" className="ccl-btn ccl-btn-primary ccl-btn-lg ccl-btn-block">
              Send enquiry <i className="fas fa-paper-plane" />
            </button>
          </form>
        </div>
      </section>
    </CclLayout>
  );
};

export default Computer;
