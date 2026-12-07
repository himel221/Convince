import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Base from './base1.jsx';
import useReveal from '../useReveal.js';
import '../concern/home.css';
import Marquee from '../../Marquee.jsx';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

// Image load na hole simple placeholder
const fallback = (text, width = 300, height = 240) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='${width}' height='${height}' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='${width > 200 ? 18 : 14}' fill='%2364748b' text-anchor='middle' dy='.3em'%3E${encodeURIComponent(text)}%3C/text%3E%3C/svg%3E`;

const onImgError = (text, w, h) => (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = fallback(text, w, h);
};

const STATS = [
  { value: '25+', label: 'Years of Excellence', icon: 'fa-award' },
  { value: '5000+', label: 'Skilled Workers', icon: 'fa-users' },
  { value: '8+', label: 'Global Clients', icon: 'fa-earth-europe' },
  { value: '100K+', label: 'Daily Production', icon: 'fa-shirt' },
];

const PILLARS = [
  {
    key: 'vision',
    icon: 'fa-eye',
    title: 'Our Vision',
    text: 'Supply sustainable fashion to the global brands around the world.',
  },
  {
    key: 'mission',
    icon: 'fa-bullseye',
    title: 'Our Mission',
    text: 'Lead in the RMG sector while driving economic growth in Bangladesh.',
  },
  {
    key: 'values',
    icon: 'fa-gem',
    title: 'Our Values',
    text: 'At Convince Group, we ensure all our staff member and workers adhere to integrity, professionalism, accountability and trust.',
    points: ['Integrity', 'Professionalism', 'Accountability', 'Trust'],
  },
];

const PRODUCT_CATEGORY = 'APPAREL PRODUCTS';
const PRODUCTS = [
  { url: IMG('vests.jpg'), name: 'VESTS' },
  { url: IMG('pullovers.jpg'), name: 'PULLOVERS' },
  { url: IMG('sweater.jpg'), name: 'ORIENTED SWEATERS' },
  { url: IMG('Waistcoat.jpg'), name: 'WAISTCOATS' },
  { url: IMG('sweater1.jpg'), name: 'SWEATERS' },
  { url: IMG('sweater2.jpg'), name: 'SWEATERS' },
  { url: IMG('vests1.jpg'), name: 'VESTS' },
];

const MACHINES = [
  { type: 'Cixing', gauge: '12gg (Fixed Gauge)', sets: '50 Sets', day: '1,100 Pcs', month: '45,000 Pcs', icon: 'fa-industry' },
  { type: 'Jinhao', gauge: '12gg (Fixed Gauge)', sets: '50 Sets', day: '1,100 Pcs', month: '30,000 Pcs', icon: 'fa-gears' },
  { type: 'Julong', gauge: '12gg (Fixed Gauge)', sets: '50 Sets', day: '1,100 Pcs', month: '30,000 Pcs', icon: 'fa-screwdriver-wrench' },
  { type: 'Etami', gauge: '12gg (Fixed Gauge)', sets: '50 Sets', day: '1,100 Pcs', month: '30,000 Pcs', icon: 'fa-industry' },
];

const LINKING = [
  { icon: 'fa-link', label: 'Process', value: 'Linking to Packing' },
  { icon: 'fa-box', label: 'Per Day Production', value: '5,500 Pcs' },
  { icon: 'fa-calendar-days', label: 'Per Month Production', value: '143,000 Pcs' },
];

const FOUR_R = [
  { icon: 'fa-boxes-stacked', title: 'Right Quantity', text: 'To dispatch right quantity of product what buyer ordered', tag: '100% Order Accuracy' },
  { icon: 'fa-circle-check', title: 'Right Quality', text: 'Ensure right quality as accepted both parties', tag: 'Quality Assured' },
  { icon: 'fa-coins', title: 'Right Cost', text: 'Everybody wants more from what they paid', tag: 'Best Value' },
  { icon: 'fa-clock', title: 'Right Time', text: 'Keeping delivery schedule is mandatory', tag: 'On-Time Delivery' },
];

const CLIENTS = [
  { name: 'LERROS', logo: IMG('lerros.jpg'), country: 'Germany' },
  { name: 'OVS', logo: IMG('ovs.png'), country: 'Italy' },
  { name: "O'STIN", logo: IMG('ostin.jpg'), country: 'Russia' },
  { name: 'GLORIA JEANS', logo: IMG('gj.png'), country: 'Russia' },
  { name: 'JEANS FRITZ', logo: IMG('jf.png'), country: 'Germany' },
  { name: 'NEW LOOK', logo: IMG('newllok.jpg'), country: 'UK' },
  { name: 'NEXT', logo: IMG('next.png'), country: 'UK' },
  { name: 'OXBOW', logo: IMG('oxbow.jpg'), country: 'France' },
  { name: 'MANGO', logo: IMG('mango.webp'), country: 'Spain' },
];

const TESTIMONIALS = [
  {
    text: 'Convince Apparels has been our trusted manufacturing partner for over a decade. Their attention to detail and commitment to quality is unmatched in the industry.',
    name: 'Sarah Johnson',
    role: 'Procurement Director, OXBOW',
  },
  {
    text: "The level of professionalism and quality assurance at Convince Apparels exceeds our expectations. They're not just a vendor, but a true partner.",
    name: 'Michael Chen',
    role: 'Head of Production, MANGO',
  },
  {
    text: 'Working with Convince Apparels has transformed our supply chain. Their innovation and reliability are second to none.',
    name: 'David Miller',
    role: 'Operations Manager, LERROS',
  },
];

const CERTIFICATES = [
  { img: 'amfori.webp', title: 'amfori BSCI', text: 'Business Social Compliance Initiative certified for ethical manufacturing practices', badge: 'Verified' },
  { img: 'iso.jpg', title: 'ISO Certified', text: 'International standards for quality management systems', badge: 'Certified' },
  { img: 'social.png', title: 'Social & Labor Convergence Program', text: 'Commitment to fair labor practices and workplace safety', badge: 'Approved' },
  { img: 'organic.png', title: 'Organic 100 Content Standard', text: 'Certified organic fiber content for sustainable fashion', badge: 'Organic Certified' },
  { img: 're100.svg', title: 'Recycled 100 Claimed Standard', text: '100% recycled content verification for eco-friendly products', badge: 'Recycled Certified' },
  { img: 'recycle1.png', title: 'Recycled Blended Claimed Standard', text: 'Certified blended recycled content for sustainable materials', badge: 'Blend Certified' },
];

const ETHICS = [
  { icon: 'fa-ban', title: 'No Child Labor or Forced Labor', text: 'We strictly prohibit child labor and forced labor in any form. All workers are of legal working age and employed voluntarily with fair wages.' },
  { icon: 'fa-handshake', title: 'Freedom of Association & Collective Bargaining', text: 'Workers have the right to form and join trade unions of their choice and engage in collective bargaining without fear of retaliation.' },
  { icon: 'fa-fire-extinguisher', title: 'Ensuring Fire Safety and Childcare Facility', text: 'State-of-the-art fire safety systems, regular drills, and on-site childcare facilities for working mothers.' },
  { icon: 'fa-scale-balanced', title: 'Ensuring No Gender Discrimination', text: 'Equal opportunities for all regardless of gender. Fair hiring, promotion, and pay practices across all positions.' },
  { icon: 'fa-hospital', title: 'Ensuring Healthcare and Maternity Leave', text: 'Comprehensive healthcare benefits and paid maternity leave for all eligible employees as per labor laws.' },
  { icon: 'fa-broom', title: 'Working Environment Under Hygienic Condition', text: 'Clean, safe, and hygienic working environment with proper ventilation, sanitation, and drinking water facilities.' },
];

const DIRECTORS = [
  {
    name: 'Mr. Rafez Alam Chowdhury',
    designation: 'Chairman & Managing Director',
    image: IMG('rafez.jpg'),
    description: 'With over 30 years of experience in the garment accessories industry, leading the company with vision and innovation.',
  },
  {
    name: 'Mr. Farzhad Ahmed',
    designation: 'Executive Director',
    image: IMG('farzad.jpg'),
    contacts: ['info@convincebd.com'],
  },
  {
    name: 'Mr. Rashik Alam Chowdhury',
    designation: 'Director',
    image: IMG('rashik.jpg'),
    contacts: ['info@convincebd.com'],
    linkedin: 'https://linkedin.com/in/rashik-chowdhury-84a5a4137',
  },
];

const Apparels = () => {
  useReveal();
  const navigate = useNavigate();

  const handleProductClick = (name) => {
    sessionStorage.setItem(
      'selectedProduct',
      JSON.stringify({ name, category: PRODUCT_CATEGORY, fromPage: 'apparels' })
    );
    navigate('/cal/products');
  };

  const handleClientClick = (name, country) => {
    sessionStorage.setItem('selectedClient', JSON.stringify({ name, country, fromPage: 'apparels' }));
    navigate('/cal/buyers');
  };

  const onCardKey = (fn) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };

  return (
    <Base flush>
      <div className="aps-page ap-page">
        {/* ================= HERO ================= */}
        <section className="ap-hero">
          <img className="ap-hero__bg" src={IMG('sweater.jpg')} alt="" aria-hidden="true" />
          <div className="ap-hero__shade" />
          <div className="aps-wrap ap-hero__inner">
            <ol className="ap-crumbs">
              <li><Link to="/">Convince Group</Link></li>
              <li><i className="fas fa-chevron-right" /></li>
              <li>Convince Apparels Ltd.</li>
            </ol>
            <span className="aps-eyebrow ap-hero__eyebrow">Convince Apparels Ltd.</span>
            <h1 className="ap-hero__title">
              Leading the Way in <span>Fashion Manufacturing</span>
            </h1>
            <p className="ap-hero__text">
              State-of-the-art production facilities and a commitment to quality that knows no bounds —
              a trusted partner for leading fashion brands worldwide.
            </p>
            <div className="ap-hero__actions">
              <Link to="/cal/products" className="aps-btn aps-btn--light">
                Explore Products <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cal/contact" className="aps-btn aps-btn--ghost">
                <i className="fas fa-envelope" /> Contact Us
              </Link>
            </div>
          </div>

        </section>

        {/* ================= STATS (hero er niche floating card) ================= */}
        <div className="ap-statbar">
          <div className="aps-wrap">
            <div className="ap-stats">
              {STATS.map((s) => (
                <div key={s.label} className="ap-stat">
                  <i className={`fas ${s.icon}`} />
                  <div>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= ABOUT ================= */}
        <section className="ap-section">
          <div className="aps-wrap ap-about">
            <div className="ap-about__media cg-reveal">
              <div className="ap-about__img ap-about__img--main">
                <img src={IMG('sweater.jpg')} alt="Convince Apparels Factory" loading="lazy" />
              </div>
              <div className="ap-about__img ap-about__img--small">
                <img src={IMG('pullovers.jpg')} alt="Pullovers by Convince Apparels" loading="lazy" />
              </div>
              <div className="ap-about__badge">
                <strong>25+</strong>
                <span>Years of<br />Excellence</span>
              </div>
            </div>

            <div className="ap-about__text cg-reveal" style={{ '--cg-delay': '0.1s' }}>
              <span className="aps-eyebrow">About Us</span>
              <h2 className="aps-title">A beacon of excellence in global fashion manufacturing</h2>
              <p className="aps-lead">
                Convince Apparels Ltd. stands as a beacon of excellence in the global fashion manufacturing landscape.
                With state-of-the-art production facilities and a commitment to quality that knows no bounds, we have
                established ourselves as a trusted partner for leading fashion brands worldwide.
              </p>
              <p className="aps-lead">
                Our journey began with a simple vision: to create garments that not only meet but exceed the expectations
                of the most discerning customers. Today, that vision has evolved into a comprehensive manufacturing ecosystem
                that combines traditional craftsmanship with cutting-edge technology.
              </p>
              <ul className="ap-about__checks">
                <li><i className="fas fa-check" /> State-of-the-art production facilities</li>
                <li><i className="fas fa-check" /> Traditional craftsmanship with cutting-edge technology</li>
                <li><i className="fas fa-check" /> Trusted partner for leading global fashion brands</li>
              </ul>
              <Link to="/cal/products" className="aps-btn aps-btn--primary">
                View Our Products <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= VISION / MISSION / VALUES ================= */}
        <section className="ap-section ap-section--alt">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Who We Are</span>
              <h2 className="aps-title">Vision, Mission &amp; Values</h2>
            </div>
            <div className="ap-pillars">
              {PILLARS.map((p, i) => (
                <article key={p.key} className={`ap-pillar ap-pillar--${p.key} cg-reveal`} style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <span className="ap-pillar__num">0{i + 1}</span>
                  <span className="ap-pillar__icon"><i className={`fas ${p.icon}`} /></span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  {p.points && (
                    <div className="ap-pillar__points">
                      {p.points.map((pt) => (
                        <span key={pt}><i className="fas fa-check" /> {pt}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PRODUCTS ================= */}
        <section className="ap-section">
          <div className="aps-wrap">
            <div className="ap-head-split cg-reveal">
              <div>
                <span className="aps-eyebrow">Our Products</span>
                <h2 className="aps-title">Premium knitwear for global brands</h2>
                <p className="aps-lead">Vests, pullovers, sweaters and waistcoats — click any product to see the full range.</p>
              </div>
              <Link to="/cal/products" className="aps-btn aps-btn--outline">
                View All Products <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>

          <Marquee wrapClassName="cg-reveal" className="ap-products" trackClassName="ap-products__track" duration={45} label="Our products">
              {[...PRODUCTS, ...PRODUCTS].map((p, i) => (
                <div
                  key={`${p.name}-${i}`}
                  className="ap-product"
                  role="button"
                  tabIndex={i < PRODUCTS.length ? 0 : -1}
                  aria-hidden={i >= PRODUCTS.length}
                  onClick={() => handleProductClick(p.name)}
                  onKeyDown={onCardKey(() => handleProductClick(p.name))}
                >
                  <div className="ap-product__img">
                    <img src={p.url} alt={p.name} loading="lazy" onError={onImgError(p.name, 300, 240)} />
                    <span className="ap-product__view">View Details <i className="fas fa-arrow-right" /></span>
                  </div>
                  <div className="ap-product__info">
                    <h3>{p.name}</h3>
                    <span>{PRODUCT_CATEGORY}</span>
                  </div>
                </div>
              ))}
            </Marquee>
        </section>

        {/* ================= PRODUCTION CAPACITY ================= */}
        <section className="ap-section ap-section--dark ap-capacity">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Production Capacity</span>
              <h2 className="aps-title">Convince Apparels Ltd. — Manufacturing Excellence</h2>
            </div>

            <div className="ap-capacity__grid">
              <div className="ap-table-card cg-reveal">
                <div className="ap-table-card__head">
                  <h3><i className="fas fa-gears" /> Knitting Machines</h3>
                  <span>200 Sets total</span>
                </div>
                <div className="ap-table-wrap">
                  <table className="ap-table">
                    <thead>
                      <tr>
                        <th>Machine Type</th>
                        <th>Gauge</th>
                        <th>Number of Machines</th>
                        <th>Per Day Production</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MACHINES.map((m) => (
                        <tr key={m.type}>
                          <td><strong>{m.type}</strong></td>
                          <td>{m.gauge}</td>
                          <td>{m.sets}</td>
                          <td>{m.day}</td>
                        </tr>
                      ))}
                      <tr className="ap-table__total">
                        <td>Total</td>
                        <td />
                        <td>200 Sets</td>
                        <td>4,400 Pcs</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="ap-monthly cg-reveal" style={{ '--cg-delay': '0.1s' }}>
                <h3 className="ap-subhead"><i className="fas fa-chart-column" /> Monthly Production</h3>
                <div className="ap-monthly__list">
                  {MACHINES.map((m) => (
                    <div key={m.type} className="ap-monthly__row">
                      <span className="ap-monthly__icon"><i className={`fas ${m.icon}`} /></span>
                      <span className="ap-monthly__name">{m.type}</span>
                      <strong>{m.month}</strong>
                    </div>
                  ))}
                </div>
                <div className="ap-monthly__total">
                  <span>Total Monthly Production</span>
                  <strong>132,000 Pcs</strong>
                </div>
              </div>
            </div>

            <div className="ap-linking cg-reveal">
              <h3 className="ap-subhead"><i className="fas fa-link" /> Linking to Packing Section</h3>
              <div className="ap-linking__grid">
                {LINKING.map((l) => (
                  <div key={l.label} className="ap-linking__card">
                    <span><i className={`fas ${l.icon}`} /></span>
                    <div>
                      <small>{l.label}</small>
                      <strong>{l.value}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= MERCHANDISING ================= */}
        <section className="ap-section">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Our Merchandising Excellence</span>
              <h2 className="aps-title">Focusing on the 4R Principles for Success</h2>
            </div>

            <div className="ap-4r">
              {FOUR_R.map((r, i) => (
                <article key={r.title} className="ap-4r__card cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
                  <span className="ap-4r__icon"><i className={`fas ${r.icon}`} /></span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  <span className="ap-4r__tag">{r.tag}</span>
                </article>
              ))}
            </div>

            <div className="ap-team">
              <div className="ap-team__media cg-reveal">
                <img src={IMG('mar.webp')} alt="Merchandising Team" loading="lazy" onError={onImgError('Team', 500, 400)} />
                <span className="ap-team__caption"><i className="fas fa-award" /> Dedicated to Excellence</span>
              </div>
              <div className="ap-team__text cg-reveal" style={{ '--cg-delay': '0.1s' }}>
                <span className="aps-eyebrow">Our Team</span>
                <h2 className="aps-title">Strong Merchandising Department</h2>
                <p className="aps-lead">
                  Our merchandising teams are always concerned about the main objectives and focus on delivering
                  excellence in every aspect of the supply chain.
                </p>
                <div className="ap-team__features">
                  <span><i className="fas fa-check" /> Professional Team</span>
                  <span><i className="fas fa-check" /> Buyer Focused</span>
                  <span><i className="fas fa-check" /> Objective Driven</span>
                </div>
                <div className="ap-team__stats">
                  <div><strong>20+</strong><span>Team Members</span></div>
                  <div><strong>25+</strong><span>Years Experience</span></div>
                  <div><strong>100%</strong><span>Client Satisfaction</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CLIENTS ================= */}
        <section className="ap-section ap-section--alt">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Our Clients</span>
              <h2 className="aps-title">Trusted by leading fashion brands worldwide</h2>
            </div>

            <div className="ap-clients">
              {CLIENTS.map((c, i) => (
                <div
                  key={c.name}
                  className="ap-client cg-reveal"
                  style={{ '--cg-delay': `${(i % 5) * 0.05}s` }}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleClientClick(c.name, c.country)}
                  onKeyDown={onCardKey(() => handleClientClick(c.name, c.country))}
                >
                  <div className="ap-client__logo">
                    <img src={c.logo} alt={c.name} loading="lazy" onError={onImgError(c.name, 150, 80)} />
                  </div>
                  <h3>{c.name}</h3>
                  <span><i className="fas fa-location-dot" /> {c.country}</span>
                </div>
              ))}
            </div>

            <div className="aps-head aps-head--center ap-testi-head cg-reveal">
              <span className="aps-eyebrow">Testimonials</span>
              <h2 className="aps-title">What Our Clients Say</h2>
            </div>
            <div className="ap-testis">
              {TESTIMONIALS.map((t, i) => (
                <figure key={t.name} className="ap-testi cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <i className="fas fa-quote-left ap-testi__quote" />
                  <blockquote>{t.text}</blockquote>
                  <figcaption>
                    <span className="ap-testi__avatar">{t.name.split(' ').map((w) => w[0]).join('')}</span>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CERTIFICATIONS ================= */}
        <section className="ap-section">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Our Certifications</span>
              <h2 className="aps-title">Recognized for Excellence &amp; Compliance</h2>
            </div>
            <div className="ap-certs">
              {CERTIFICATES.map((c, i) => (
                <article key={c.title} className="ap-cert cg-reveal" style={{ '--cg-delay': `${(i % 3) * 0.08}s` }}>
                  <div className="ap-cert__img">
                    <img src={IMG(c.img)} alt={c.title} loading="lazy" onError={onImgError(c.title.split(' ')[0], 120, 120)} />
                  </div>
                  <div className="ap-cert__body">
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    <span className="ap-cert__badge"><i className="fas fa-circle-check" /> {c.badge}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ETHICS ================= */}
        <section className="ap-section ap-section--alt">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Ethics &amp; Compliance</span>
              <h2 className="aps-title">Our Commitment to Ethical Practices &amp; Social Responsibility</h2>
            </div>
            <div className="ap-ethics">
              {ETHICS.map((e, i) => (
                <article key={e.title} className="ap-ethic cg-reveal" style={{ '--cg-delay': `${(i % 3) * 0.08}s` }}>
                  <div className="ap-ethic__top">
                    <span className="ap-ethic__icon"><i className={`fas ${e.icon}`} /></span>
                    <span className="ap-ethic__status"><i className="fas fa-check" /> Compliant</span>
                  </div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= BOARD OF DIRECTORS ================= */}
        <section className="ap-section">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Board of Directors</span>
              <h2 className="aps-title">Meet the visionary leaders behind Convince Apparels Ltd.</h2>
            </div>
            <div className="ap-directors">
              {DIRECTORS.map((d, i) => (
                <article key={d.name} className="ap-director cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <div className="ap-director__img">
                    <img
                      src={d.image}
                      alt={d.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}&size=400&background=0b1120&color=fff&bold=true`;
                      }}
                    />
                  </div>
                  <div className="ap-director__body">
                    <span className="ap-director__role">{d.designation}</span>
                    <h3>{d.name}</h3>
                    {d.description && <p>{d.description}</p>}
                    {d.contacts && (
                      <div className="ap-director__links">
                        {d.contacts.map((em) => (
                          <a key={em} href={`mailto:${em}`}><i className="fas fa-envelope" /> {em}</a>
                        ))}
                        {d.linkedin && (
                          <a href={d.linkedin} target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-linkedin-in" /> LinkedIn Profile
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="ap-cta">
          <div className="aps-wrap ap-cta__inner cg-reveal">
            <div>
              <span className="aps-eyebrow">Work With Us</span>
              <h2>Ready to Work With Us?</h2>
              <p>Let&apos;s discuss how we can help with your apparel manufacturing needs.</p>
            </div>
            <div className="ap-cta__actions">
              <Link to="/cal/contact" className="aps-btn aps-btn--light">
                Contact Us <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cal/buyers" className="aps-btn aps-btn--ghost">Our Buyers</Link>
            </div>
          </div>
        </section>
      </div>
    </Base>
  );
};

export default Apparels;
