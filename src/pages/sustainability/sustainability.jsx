import React from 'react';
import { Link } from 'react-router-dom';
import Base from '../base.jsx';
import useReveal from '../useReveal.js';
import '../corporate.css';
import './sustainability.css';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + encodeURI(name);

/* Hero er highlight card.
   Convince er nijer verified figure (jemon energy/water saving %) thakle ekhane boshao. */
const HIGHLIGHTS = [
  { value: '6', label: 'Certifications & Standards' },
  { value: 'OCS · RCS', label: 'Certified Sustainable Materials' },
  { value: 'SGS · OEKO-TEX', label: 'Tested & Certified Trims' },
];

/* Environment initiatives (structure: etafil.com/sustainability er moto).
   `facts` e real number boshale card hisebe dekhabe, jemon { value: '40%', label: 'Water saved' }. */
const INITIATIVES = [
  {
    id: 'emissions',
    icon: 'fa-solar-panel',
    title: 'Reducing CO₂ emissions',
    image: 'sus-solar.jpg',
    text: [
      'Energy is one of the biggest sources of emissions in textile manufacturing. We are steadily lowering our carbon footprint by investing in energy-efficient machinery, recovering heat from our processes and planning production to avoid waste.',
      'Every upgrade is chosen to cut energy use per unit produced, while keeping the quality and reliability our buyers expect.',
    ],
    facts: [
      { icon: 'fa-gears', label: 'Energy-efficient, automated machinery' },
      { icon: 'fa-fire-flame-curved', label: 'Heat recovery from production' },
      { icon: 'fa-chart-line', label: 'Smart production planning' },
    ],
    checks: ['Carbon footprint reduction', 'Clean technology investment', 'Efficient energy management', 'Sustainable manufacturing'],
  },
  {
    id: 'water',
    icon: 'fa-droplet',
    title: 'Water management & recycling',
    image: 'sus-water.jpg',
    text: [
      'Dyeing is water-intensive, so responsible water use sits at the heart of our environmental work. Optimised recipes, modern dyeing machines and right-first-time shade matching in our laboratory reduce the water needed for every batch.',
      'Wherever possible, treated water is reused in our processes, reducing groundwater extraction and protecting local water resources.',
    ],
    facts: [
      { icon: 'fa-flask', label: 'Right-first-time lab shade matching' },
      { icon: 'fa-rotate', label: 'Reuse of treated process water' },
      { icon: 'fa-water', label: 'Reduced groundwater extraction' },
    ],
    checks: ['Reduce freshwater consumption', 'Improve water resource management', 'Minimise environmental impact', 'Sustainable manufacturing'],
  },
  {
    id: 'waste',
    icon: 'fa-recycle',
    title: 'Reuse & recycling of waste',
    image: 'sus-recycle.jpg',
    text: [
      'We treat waste as a resource. Yarn and fabric off-cuts, cones, cartons and plastic packaging are collected and segregated at source so they can be reused or recycled instead of going to landfill.',
      'Through our certified recycled material programmes, recycled fibres find their way back into new products for our buyers.',
    ],
    facts: [
      { icon: 'fa-boxes-stacked', label: 'Segregation of waste at source' },
      { icon: 'fa-box-open', label: 'Reuse of cones & packaging' },
      { icon: 'fa-shirt', label: 'Recycled fibre programmes (RCS)' },
    ],
    checks: ['Less waste to landfill', 'Circular use of materials', 'Recycled content in products', 'Responsible packaging'],
  },
  {
    id: 'wastewater',
    icon: 'fa-filter',
    title: 'Improving wastewater quality',
    image: 'sus-etp.jpg',
    text: [
      'Wastewater from our dyeing operations is treated before it is released into the environment. The treatment process removes dyes, chemicals and other harmful substances, protecting local rivers, groundwater and ecosystems.',
      'Combined with controlled chemical management and regular testing, this helps us meet environmental regulations and buyer requirements, and to keep improving year after year.',
    ],
    facts: [
      { icon: 'fa-industry', label: 'Effluent treatment before discharge' },
      { icon: 'fa-vial', label: 'Regular water-quality testing' },
      { icon: 'fa-hand-holding-droplet', label: 'Controlled chemical management' },
    ],
    checks: ['Environmental compliance', 'Safer chemical use', 'Protection of local waterways', 'Continuous improvement'],
  },
];

const MATERIALS = [
  { img: 'organic.png', name: 'Organic Content Standard (OCS 100)', text: 'Verifies organically grown fibre content from source to finished product.' },
  { img: 're100.svg', name: 'Recycled Claim Standard (RCS 100)', text: 'Verifies products made with 100% recycled input materials.' },
  { img: 'recycle1.png', name: 'Recycled Claim Standard (Blended)', text: 'Verifies products that blend recycled and virgin materials.' },
];

const CERTIFICATIONS = [
  { img: 'amfori.webp', name: 'amfori BSCI', text: 'Social compliance and ethical working conditions.' },
  { img: 'iso.jpg', name: 'ISO Certified', text: 'International quality management standards.' },
  { img: 'social.png', name: 'SLCP', text: 'Social & Labor Convergence Program assessment.' },
  { img: 'organic.png', name: 'OCS', text: 'Organic Content Standard.' },
  { img: 're100.svg', name: 'RCS 100', text: 'Recycled Claim Standard 100.' },
  { img: 'recycle1.png', name: 'RCS Blended', text: 'Recycled Claim Standard (Blended).' },
];

const Sustainability = () => {
  useReveal();

  const hero = (
    <section className="cg-hero su-hero">
      <img className="cg-hero__bg" src={IMG('sus-hero.jpg')} alt="" aria-hidden="true" />
      <div className="cg-hero__shade" />
      <div className="cg-wrap cg-hero__inner">
        <ol className="cg-crumbs">
          <li><Link to="/">Home</Link></li>
          <li><i className="fas fa-chevron-right" /></li>
          <li>Sustainability</li>
        </ol>
        <span className="cg-eyebrow">Conscious Manufacturing</span>
        <h1 className="cg-hero__title">Products that <span>don&apos;t cost the earth</span></h1>
        <p className="cg-hero__text">
          Every product tells a story of responsibility. From coloured yarn to the finished
          garment, we are redefining what it means to manufacture sustainably, without
          compromising on strength, colour or quality.
        </p>
        <div className="su-hero__stats">
          {HIGHLIGHTS.map((h) => (
            <div key={h.label}>
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <Base hero={hero} flush>
      <div className="cg-page su-page">
        {/* ---------- Environment intro + quick nav ---------- */}
        <section className="cg-section">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center su-intro cg-reveal">
              <span className="cg-eyebrow">Environment</span>
              <h2 className="cg-title">
                We believe in integrating technology, sustainability and business to protect our planet.
              </h2>
            </div>
            <div className="su-nav">
              {INITIATIVES.map((it, i) => (
                <a key={it.id} href={`#${it.id}`} className="su-nav__item cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
                  <span className="su-nav__no">{String(i + 1).padStart(2, '0')}</span>
                  <i className={`fas ${it.icon}`} />
                  <strong>{it.title}</strong>
                  <span className="su-nav__go">Read more <i className="fas fa-arrow-down" /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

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
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="su-init__body cg-reveal" style={{ '--cg-delay': '0.12s' }}>
                <span className="cg-eyebrow">Initiative {String(i + 1).padStart(2, '0')}</span>
                <h2 className="cg-title">{it.title}</h2>
                {it.text.map((p) => <p key={p.slice(0, 24)} className="su-init__p">{p}</p>)}

                <div className="su-facts">
                  {it.facts.map((f) => (
                    <div key={f.label} className="su-fact">
                      <i className={`fas ${f.icon}`} />
                      <span>{f.label}</span>
                    </div>
                  ))}
                </div>

                <ul className="su-checks">
                  {it.checks.map((c) => <li key={c}><i className="fas fa-check" /> {c}</li>)}
                </ul>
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
              <p className="cg-lead">
                We help our buyers build more responsible collections with independently certified
                organic and recycled materials, verified at every step of the supply chain.
              </p>
              <Link to="/cal/products" className="cg-btn cg-btn--light">
                Explore Apparel Products <i className="fas fa-arrow-right" />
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
              <p className="cg-lead">Ethical, safe and sustainable manufacturing, independently verified.</p>
            </div>
            <div className="su-certs">
              {CERTIFICATIONS.map((c, i) => (
                <div key={c.name} className="su-cert cg-reveal" style={{ '--cg-delay': `${i * 0.06}s` }}>
                  <div className="su-cert__logo"><img src={IMG(c.img)} alt={c.name} loading="lazy" /></div>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="cg-section cg-section--tight">
          <div className="cg-wrap">
            <div className="cg-cta cg-reveal">
              <div>
                <h2>Join the movement for responsible manufacturing</h2>
                <p>Every product you source from Convince Group supports a cleaner, fairer world.</p>
              </div>
              <div className="cg-cta__actions">
                <Link to="/contact" className="cg-btn cg-btn--light">
                  Source Responsibly <i className="fas fa-arrow-right" />
                </Link>
                <Link to="/products" className="cg-btn cg-btn--ghost">Our Products</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Base>
  );
};

export default Sustainability;
