import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Base3 from './base3.jsx';
import useReveal from '../useReveal.js';
import '../concern/home.css';
import Marquee from '../../Marquee.jsx';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

// Image load na hole simple placeholder
const fallback = (text, width = 300, height = 240) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='${width}' height='${height}' fill='%23f2f2f2'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='${width > 200 ? 18 : 14}' fill='%235f5f5f' text-anchor='middle' dy='.3em'%3E${encodeURIComponent(text)}%3C/text%3E%3C/svg%3E`;

const onImgError = (text, w, h) => (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = fallback(text, w, h);
};

const STATS = [
  { value: '20+', label: 'Years of Excellence', icon: 'fa-award' },
  { value: '500+', label: 'Skilled Technicians', icon: 'fa-users' },
  { value: '100+', label: 'Global Clients', icon: 'fa-earth-europe' },
  { value: '150K+', label: 'Daily Capacity (kg)', icon: 'fa-weight-hanging' },
];

const SERVICE_CATEGORY = 'DYEING SERVICES';
const SERVICES = [
  { url: IMG('dyeingfebric.png'), name: 'FABRIC DYEING' },
  { url: IMG('yarn.webp'), name: 'YARN DYEING' },
  { url: IMG('disperse-dyeing.webp'), name: 'DISPERSE DYEING' },
  { url: IMG('pigment-dyeing.webp'), name: 'PIGMENT DYEING' },
  { url: IMG('germentsdyeing.webp'), name: 'GARMENT DYEING' },
  { url: IMG('reactivedyeing.jpg'), name: 'REACTIVE DYEING' },
];

const CAPACITY = [
  { product: 'Fabric Dyeing', capacity: '50,000 kg/day', icon: 'fa-scroll' },
  { product: 'Yarn Dyeing', capacity: '30,000 kg/day', icon: 'fa-circle-dot' },
  { product: 'Garment Dyeing', capacity: '20,000 pcs/day', icon: 'fa-shirt' },
  { product: 'Reactive Dyeing', capacity: '40,000 kg/day', icon: 'fa-flask' },
  { product: 'Disperse Dyeing', capacity: '35,000 kg/day', icon: 'fa-temperature-high' },
  { product: 'Pigment Dyeing', capacity: '25,000 kg/day', icon: 'fa-palette' },
  { product: 'Sulfur Dyeing', capacity: '15,000 kg/day', icon: 'fa-droplet' },
  { product: 'Fabric Finishing', capacity: '60,000 mtr/day', icon: 'fa-wand-magic-sparkles' },
  { product: 'Quality Testing', capacity: '100% inspection', icon: 'fa-microscope' },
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
    text: 'Convince Dyeing has exceptional color matching capabilities. Their consistency and quality control are unmatched in the industry. A truly reliable partner for our premium collections.',
    name: 'Maria Garcia',
    role: 'Quality Director, ZARA',
  },
  {
    text: 'Their eco-friendly dyeing process and commitment to sustainability align perfectly with our brand values. The team is professional and always meets our tight deadlines.',
    name: 'James Wilson',
    role: 'Sourcing Manager, H&M',
  },
  {
    text: 'The advanced technology and technical expertise at Convince Dyeing ensures perfect results every time. Highly recommended for high-end fashion requirements.',
    name: 'Yuki Tanaka',
    role: 'Production Head, UNIQLO',
  },
];

const DIRECTORS = [
  {
    name: 'Mr. Rafez Alam Chowdhury',
    designation: 'Chairman & Managing Director',
    image: IMG('rafez.jpg'),
    description: 'With over 30 years of experience in the textile dyeing industry, leading the company with vision and innovation towards sustainable excellence.',
  },
  {
    name: 'Mr. Farzhad Ahmed',
    designation: 'Executive Director',
    image: IMG('farzad.jpg'),
    contacts: ['info@convincebd.com'],
  },
  {
    name: 'Mr. Rashik Alam Chowdhury',
    designation: 'Executive Director',
    image: IMG('rashik.jpg'),
    contacts: ['info@convincebd.com'],
    linkedin: 'https://linkedin.com/in/rashik-chowdhury-84a5a4137',
  },
];

const Dyeing = () => {
  useReveal();
  const navigate = useNavigate();

  const handleServiceClick = (name) => {
    sessionStorage.setItem('selectedProduct', JSON.stringify({ name, category: SERVICE_CATEGORY, fromPage: 'dyeing' }));
    navigate('/cdl/products');
  };

  const handleClientClick = (name, country) => {
    sessionStorage.setItem('selectedClient', JSON.stringify({ name, country, fromPage: 'dyeing' }));
    navigate('/cdl/buyers');
  };

  const onCardKey = (fn) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };

  return (
    <Base3 flush>
      <div className="aps-page ap-page">
        {/* ================= HERO ================= */}
        <section className="ap-hero">
          <img className="ap-hero__bg" src={IMG('Dyeing1.jpg')} alt="" aria-hidden="true" />
          <div className="ap-hero__shade" />
          <div className="aps-wrap ap-hero__inner">
            <ol className="ap-crumbs">
              <li><Link to="/">Convince Group</Link></li>
              <li><i className="fas fa-chevron-right" /></li>
              <li>Convince Dyeing Industries Ltd.</li>
            </ol>
            <span className="aps-eyebrow ap-hero__eyebrow">Convince Dyeing Industries Ltd.</span>
            <h1 className="ap-hero__title">
              Leading the Way in <span>Textile Dyeing</span> &amp; Finishing
            </h1>
            <p className="ap-hero__text">
              Premium Quality Dyeing &amp; Finishing Services for Global Textile Leaders.
            </p>
            <div className="ap-hero__actions">
              <Link to="/cdl/products" className="aps-btn aps-btn--light">
                Explore Services <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cdl/contact" className="aps-btn aps-btn--ghost">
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
                <img src={IMG('dyeing.jpg')} alt="Convince Dyeing Factory" loading="lazy" />
              </div>
              <div className="ap-about__img ap-about__img--small">
                <img src={IMG('cotton-fabric-dyeing.jpg')} alt="Fabric dyeing by Convince Dyeing" loading="lazy" />
              </div>
              <div className="ap-about__badge">
                <strong>20+</strong>
                <span>Years of<br />Excellence</span>
              </div>
            </div>

            <div className="ap-about__text cg-reveal" style={{ '--cg-delay': '0.1s' }}>
              <span className="aps-eyebrow">About Us</span>
              <h2 className="aps-title">Leading the Way in Textile Dyeing &amp; Finishing</h2>
              <p className="aps-lead">
                Convince Dyeing Industries Ltd. is a state-of-the-art textile dyeing and finishing facility
                equipped with the latest German and Japanese technology. We specialize in high-quality fabric
                dyeing, yarn dyeing, garment dyeing, and advanced printing services. Our commitment to
                color consistency, eco-friendly processes, and timely delivery has made us a preferred
                partner for leading fashion brands worldwide.
              </p>
              <p className="aps-lead">
                With a focus on sustainability and innovation, we utilize advanced water treatment plants,
                energy-efficient machinery, and eco-friendly dyes to minimize our environmental footprint.
                Our laboratory is equipped with cutting-edge testing equipment to ensure every batch meets
                international quality standards including ISO, OEKO-TEX, and GOTS certifications.
              </p>
              <ul className="ap-about__checks">
                <li><i className="fas fa-check" /> Latest German and Japanese dyeing technology</li>
                <li><i className="fas fa-check" /> Advanced water treatment &amp; eco-friendly dyes</li>
                <li><i className="fas fa-check" /> ISO, OEKO-TEX and GOTS quality standards</li>
              </ul>
              <Link to="/cdl/products" className="aps-btn aps-btn--primary">
                View Our Services <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= SERVICES ================= */}
        <section className="ap-section ap-section--alt">
          <div className="aps-wrap">
            <div className="ap-head-split cg-reveal">
              <div>
                <span className="aps-eyebrow">Our Services</span>
                <h2 className="aps-title">Yarn, fabric &amp; garment dyeing</h2>
                <p className="aps-lead">Click any service to see its full specifications and request a quote.</p>
              </div>
              <Link to="/cdl/products" className="aps-btn aps-btn--outline">
                View All Services <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>

          <Marquee wrapClassName="cg-reveal" className="ap-products" trackClassName="ap-products__track" duration={45} label="Our services">
              {[...SERVICES, ...SERVICES].map((p, i) => (
                <div
                  key={`${p.name}-${i}`}
                  className="ap-product"
                  role="button"
                  tabIndex={i < SERVICES.length ? 0 : -1}
                  aria-hidden={i >= SERVICES.length}
                  onClick={() => handleServiceClick(p.name)}
                  onKeyDown={onCardKey(() => handleServiceClick(p.name))}
                >
                  <div className="ap-product__img">
                    <img src={p.url} alt={p.name} loading="lazy" onError={onImgError(p.name, 300, 240)} />
                    <span className="ap-product__view">View Details <i className="fas fa-arrow-right" /></span>
                  </div>
                  <div className="ap-product__info">
                    <h3>{p.name}</h3>
                    <span>{SERVICE_CATEGORY}</span>
                  </div>
                </div>
              ))}
            </Marquee>
        </section>

        {/* ================= PRODUCTION CAPACITY ================= */}
        <section className="ap-section ap-section--dark">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Production Capacity</span>
              <h2 className="aps-title">Our daily manufacturing capabilities</h2>
            </div>
            <div className="ap-capgrid ap-capgrid--3">
              {CAPACITY.map((c, i) => (
                <div key={c.product} className="ap-capgrid__card cg-reveal" style={{ '--cg-delay': `${(i % 3) * 0.06}s` }}>
                  <span className="ap-capgrid__icon"><i className={`fas ${c.icon}`} /></span>
                  <div>
                    <h3>{c.product}</h3>
                    <strong>{c.capacity}</strong>
                  </div>
                  <span className="ap-capgrid__badge">Per Day</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CLIENTS ================= */}
        <section className="ap-section">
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

        {/* ================= BOARD OF DIRECTORS ================= */}
        <section className="ap-section ap-section--alt">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Board of Directors</span>
              <h2 className="aps-title">Meet the visionary leaders behind Convince Dyeing Industries Ltd.</h2>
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
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}&size=400&background=000&color=fff&bold=true`;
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
        <section className="ap-cta ap-cta--spaced">
          <div className="aps-wrap ap-cta__inner cg-reveal">
            <div>
              <span className="aps-eyebrow">Work With Us</span>
              <h2>Ready to Work With Us?</h2>
              <p>Let&apos;s discuss how we can help with your textile dyeing and finishing needs.</p>
            </div>
            <div className="ap-cta__actions">
              <Link to="/cdl/contact" className="aps-btn aps-btn--light">
                Contact Us <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cdl/buyers" className="aps-btn aps-btn--ghost">Our Buyers</Link>
            </div>
          </div>
        </section>
      </div>
    </Base3>
  );
};

export default Dyeing;
