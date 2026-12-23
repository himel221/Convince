// SustainabilityContent.jsx - Sustainability page er content (Convince Group + company site e shared)
// Environment intro, 4 ta initiative, sustainable materials, certification, CTA.
import React from 'react';
import { Link } from 'react-router-dom';
import '../corporate.css';
import './sustainability.css';
import '../reveal.css';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + encodeURI(name);

/* Hero er highlight card.
   Convince er nijer verified figure (jemon energy/water saving %) thakle ekhane boshao. */
/* Environment initiatives (structure: etafil.com/sustainability er moto).
   `facts` e real number boshale card hisebe dekhabe, jemon { value: '40%', label: 'Water saved' }. */
const INITIATIVES = [
  {
    id: 'emissions',
    icon: 'fa-solar-panel',
    title: 'Lower CO₂ emissions',
    image: 'sus-solar.jpg',
    text: 'Efficient machinery, heat recovery and smarter planning cut the energy behind every unit we make.',
    facts: [
      { icon: 'fa-gears', label: 'Energy-efficient machinery' },
      { icon: 'fa-fire-flame-curved', label: 'Process heat recovery' },
      { icon: 'fa-chart-line', label: 'Smart production planning' },
    ],
  },
  {
    id: 'water',
    icon: 'fa-droplet',
    title: 'Responsible water use',
    image: 'sus-water.jpg',
    text: 'Optimised recipes and right-first-time dyeing use less water per batch, with treated water reused where possible.',
    facts: [
      { icon: 'fa-flask', label: 'Right-first-time shade matching' },
      { icon: 'fa-rotate', label: 'Treated water reuse' },
      { icon: 'fa-water', label: 'Less groundwater extraction' },
    ],
  },
  {
    id: 'waste',
    icon: 'fa-recycle',
    title: 'Less waste, more reuse',
    image: 'sus-recycle.jpg',
    text: 'Off-cuts, cones and packaging are segregated at source and reused or recycled, not sent to landfill.',
    facts: [
      { icon: 'fa-boxes-stacked', label: 'Segregation at source' },
      { icon: 'fa-box-open', label: 'Reused cones & packaging' },
      { icon: 'fa-shirt', label: 'RCS recycled fibres' },
    ],
  },
  {
    id: 'wastewater',
    icon: 'fa-filter',
    title: 'Cleaner wastewater',
    image: 'sus-etp.jpg',
    text: 'All dyeing effluent is treated and regularly tested before discharge, protecting local rivers and groundwater.',
    facts: [
      { icon: 'fa-industry', label: 'Effluent treatment (ETP)' },
      { icon: 'fa-vial', label: 'Regular quality testing' },
      { icon: 'fa-hand-holding-droplet', label: 'Controlled chemicals' },
    ],
  },
];

const MATERIALS = [
  { img: 'organic.png', name: 'OCS 100', text: 'Certified organic fibre content.' },
  { img: 're100.svg', name: 'RCS 100', text: '100% recycled input materials.' },
  { img: 'recycle1.png', name: 'RCS Blended', text: 'Recycled and virgin material blends.' },
];

const CERTIFICATIONS = [
  { img: 'amfori.webp', name: 'amfori BSCI' },
  { img: 'iso.jpg', name: 'ISO' },
  { img: 'social.png', name: 'SLCP' },
  { img: 'organic.png', name: 'OCS' },
  { img: 're100.svg', name: 'RCS 100' },
  { img: 'recycle1.png', name: 'RCS Blended' },
];

const GROUP_CTA = {
  title: 'Source responsibly with Convince Group',
  text: 'Cleaner production, certified materials, one trusted partner.',
  primary: { to: '/contact', label: 'Source Responsibly' },
  secondary: { to: '/products', label: 'Our Products' },
};

/*
 * intro         = Environment heading er niche chhoto lekha (optional)
 * materialsLink = Sustainable materials er button { to, label }
 * cta           = shesher CTA { title, text, primary: { to, label }, secondary: { to, label } }
 * beforeCta     = CTA er age extra section (jemon company r Ethics)
 * afterIntro    = Environment intro er por extra section (jemon zipper er practice)
 */
const SustainabilityContent = ({
  intro,
  materialsLink = { to: '/cal/products', label: 'Explore Apparel Products' },
  cta = GROUP_CTA,
  beforeCta = null,
  afterIntro = null,
}) => (
  <div className="cg-page su-page rv-page">
    {/* ---------- Environment intro + quick nav ---------- */}
    <section className="cg-section">
      <div className="cg-wrap">
        <div className="cg-head cg-head--center su-intro cg-reveal">
          <span className="cg-eyebrow">Environment</span>
          <h2 className="cg-title">
            Responsible manufacturing, built into every process.
          </h2>
          {intro && <p className="cg-lead">{intro}</p>}
        </div>
        <div className="su-nav">
          {INITIATIVES.map((it, i) => (
            <a key={it.id} href={`#${it.id}`} className="su-nav__item cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
              <i className={`fas ${it.icon}`} />
              <strong>{it.title}</strong>
              <span className="su-nav__go">View <i className="fas fa-arrow-down" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>

    {afterIntro}

    {/* ---------- Initiatives ---------- */}
    {INITIATIVES.map((it, i) => (
      <section
        key={it.id}
        id={it.id}
        className={`cg-section su-init ${i % 2 === 0 ? 'cg-section--alt' : ''}`}
      >
        <div className={`cg-wrap su-init__grid ${i % 2 ? 'su-init__grid--flip' : ''}`}>
          <div className="su-init__media cg-reveal">
            <img src={IMG(it.image)} alt={it.title} loading="lazy" />
            <span className="su-init__badge">
              <i className={`fas ${it.icon}`} />
            </span>
          </div>

          <div className="su-init__body cg-reveal" style={{ '--cg-delay': '0.12s' }}>
            <span className="cg-eyebrow">Initiative {String(i + 1).padStart(2, '0')}</span>
            <h2 className="cg-title">{it.title}</h2>
            <p className="su-init__p">{it.text}</p>

            <div className="su-facts">
              {it.facts.map((f) => (
                <div key={f.label} className="su-fact">
                  <i className={`fas ${f.icon}`} />
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    ))}

    {/* ---------- Sustainable materials ---------- */}
    <section className="cg-section cg-section--dark">
      <div className="cg-wrap su-materials">
        <div className="su-materials__text cg-reveal">
          <span className="cg-eyebrow">Sustainable Materials</span>
          <h2 className="cg-title">Certified recycled &amp; organic options</h2>
          <p className="cg-lead">Independently verified materials for more responsible collections.</p>
          <Link to={materialsLink.to} className="cg-btn cg-btn--light">
            {materialsLink.label} <i className="fas fa-arrow-right" />
          </Link>
        </div>
        <div className="su-materials__list">
          {MATERIALS.map((m, i) => (
            <div key={m.name} className="su-material cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
              <div className="su-material__logo"><img src={IMG(m.img)} alt={m.name} loading="lazy" /></div>
              <div>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ---------- Certifications ---------- */}
    <section className="cg-section" id="certifications">
      <div className="cg-wrap">
        <div className="cg-head cg-head--center cg-reveal">
          <span className="cg-eyebrow">Compliance</span>
          <h2 className="cg-title">Certifications &amp; standards</h2>
          <p className="cg-lead">Independently verified, ethical and safe manufacturing.</p>
        </div>
        <div className="su-certs">
          {CERTIFICATIONS.map((c, i) => (
            <div key={c.name} className="su-cert cg-reveal" style={{ '--cg-delay': `${i * 0.06}s` }}>
              <div className="su-cert__logo"><img src={IMG(c.img)} alt={c.name} loading="lazy" /></div>
              <h3>{c.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>


    {beforeCta}

    {/* ---------- CTA ---------- */}
    <section className="cg-section cg-section--tight">
      <div className="cg-wrap">
        <div className="cg-cta cg-reveal">
          <div>
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
          </div>
          <div className="cg-cta__actions">
            <Link to={cta.primary.to} className="cg-btn cg-btn--light">
              {cta.primary.label} <i className="fas fa-arrow-right" />
            </Link>
            <Link to={cta.secondary.to} className="cg-btn cg-btn--ghost">{cta.secondary.label}</Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default SustainabilityContent;
