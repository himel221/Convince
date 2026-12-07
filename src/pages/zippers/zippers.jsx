import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Base2 from './base2.jsx';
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
  { value: '25+', label: 'Years of Excellence', icon: 'fa-award' },
  { value: '150+', label: 'Skilled Workers', icon: 'fa-users' },
  { value: '8+', label: 'Global Clients', icon: 'fa-earth-europe' },
  { value: '10K+', label: 'Daily Production', icon: 'fa-grip-lines-vertical' },
];

const PRODUCT_CATEGORY = 'ZIPPER PRODUCTS';
const PRODUCTS = [
  { url: IMG('nylon.jpg'), name: 'NYLON' },
  { url: IMG('zipper.jpg'), name: 'VISLON' },
  { url: IMG('metal.jpg'), name: 'METAL ZIPPER' },
  { url: IMG('elastic.jpg'), name: 'ELASTIC' },
  { url: IMG('tap.jpg'), name: 'GUM TAPE' },
  { url: IMG('twill.jpg'), name: 'TWILL TAPE' },
  { url: IMG('Draw.jpg'), name: 'DRAW STRING' },
];

const CAPACITY = [
  { product: 'Vislon/Plastic Zipper', capacity: '4000 dz', icon: 'fa-grip-lines-vertical' },
  { product: 'Nylon Zipper', capacity: '8000 dz', icon: 'fa-bolt' },
  { product: 'Metal Zipper', capacity: '8000 dz', icon: 'fa-gear' },
  { product: 'Gum Tape', capacity: '5000 roll', icon: 'fa-tape' },
  { product: 'Elastic', capacity: '1400 roll', icon: 'fa-arrows-left-right' },
  { product: 'Draw String', capacity: '55,000 mtr', icon: 'fa-link' },
  { product: 'Draw Cord', capacity: '30,000 mtr', icon: 'fa-plug' },
  { product: 'Inter Lining', capacity: '100,000 yds', icon: 'fa-ruler-horizontal' },
  { product: 'PVC Sheet', capacity: '1.50 mt', icon: 'fa-scroll' },
  { product: 'Poly Bag', capacity: '6800 lbs', icon: 'fa-bag-shopping' },
  { product: 'Metal (zinc/Copper)', capacity: '161 mt', icon: 'fa-industry' },
  { product: 'Sewing Thread', capacity: '6000 cone', icon: 'fa-circle-dot' },
];

const CLIENTS = [
  { name: 'ATLAS', logo: IMG('ATLAS.png'), country: 'Spain' },
  { name: 'BONPRIX', logo: IMG('BONPRIX.png'), country: 'Sweden' },
  { name: 'FIFTY FACTORY', logo: IMG('FIFTY FACTORY.jpg'), country: 'Japan' },
  { name: 'LA REDOUTE', logo: IMG('la.png'), country: 'USA' },
  { name: 'LONSDALE', logo: IMG('londsale.png'), country: 'USA' },
  { name: 'SMYK', logo: IMG('smyk.png'), country: 'USA' },
  { name: 'SPRING FIELD', logo: IMG('springfield.jpg'), country: 'Germany' },
  { name: 'SERGENT MAJOR', logo: IMG('sergentmajor.png'), country: 'USA' },
];

const TESTIMONIALS = [
  {
    text: 'Convince Zipper has been our trusted manufacturing partner for over a decade. Their attention to detail and commitment to quality is unmatched in the industry.',
    name: 'Sarah Johnson',
    role: 'Procurement Director, ATLAS',
  },
  {
    text: "The level of professionalism and quality assurance at Convince Zipper exceeds our expectations. They're not just a vendor, but a true partner.",
    name: 'Michael Chen',
    role: 'Head of Production, SMYK',
  },
  {
    text: 'Working with Convince Zipper has transformed our supply chain. Their innovation and reliability are second to none.',
    name: 'David Miller',
    role: 'Operations Manager, FIFTY FIELD',
  },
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
    designation: 'Executive Director',
    image: IMG('rashik.jpg'),
    contacts: ['info@convincebd.com'],
    linkedin: 'https://linkedin.com/in/rashik-chowdhury-84a5a4137',
  },
];

const Zippers = () => {
  useReveal();
  const navigate = useNavigate();

  const handleProductClick = (name) => {
    sessionStorage.setItem('selectedProduct', JSON.stringify({ name, category: PRODUCT_CATEGORY, fromPage: 'zippers' }));
    navigate('/cza/products');
  };

  const handleClientClick = (name, country) => {
    sessionStorage.setItem('selectedClient', JSON.stringify({ name, country, fromPage: 'zippers' }));
    navigate('/cza/buyers');
  };

  const onCardKey = (fn) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };

  return (
    <Base2 flush>
      <div className="aps-page ap-page">
        {/* ================= HERO ================= */}
        <section className="ap-hero">
          <img className="ap-hero__bg" src={IMG('1.jpg')} alt="" aria-hidden="true" />
          <div className="ap-hero__shade" />
          <div className="aps-wrap ap-hero__inner">
            <ol className="ap-crumbs">
              <li><Link to="/">Convince Group</Link></li>
              <li><i className="fas fa-chevron-right" /></li>
              <li>Convince Zipper &amp; Accessories Ltd.</li>
            </ol>
            <span className="aps-eyebrow ap-hero__eyebrow">Convince Zipper &amp; Accessories Ltd.</span>
            <h1 className="ap-hero__title">
              Leading the Way in <span>Zipper &amp; Accessories</span> Manufacturing
            </h1>
            <p className="ap-hero__text">
              Premium Quality Zippers &amp; Garment Accessories for Global Fashion Leaders.
            </p>
            <div className="ap-hero__actions">
              <Link to="/cza/products" className="aps-btn aps-btn--light">
                Explore Products <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cza/contact" className="aps-btn aps-btn--ghost">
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
                <img src={IMG('zipper.jpg')} alt="Convince Zipper Factory" loading="lazy" />
              </div>
              <div className="ap-about__img ap-about__img--small">
                <img src={IMG('metal.jpg')} alt="Metal zippers by Convince Zipper" loading="lazy" />
              </div>
              <div className="ap-about__badge">
                <strong>2001</strong>
                <span>Established<br />in Dhaka</span>
              </div>
            </div>

            <div className="ap-about__text cg-reveal" style={{ '--cg-delay': '0.1s' }}>
              <span className="aps-eyebrow">About Us</span>
              <h2 className="aps-title">Leading the Way in Zipper &amp; Accessories Manufacturing</h2>
              <p className="aps-lead">
                Convince Zipper &amp; Accessories Ltd. was established in 2001 at its own multi-plan building with all
                modern facilities based on buyer&apos;s requirements. The company&apos;s one and only mission are to manufacture
                and export different types of quality Zipper, (Vislon, Nylon, Metal) Elastic, Gum tape, Twill tape,
                Draw String, Draw Cord as per Buyer&apos;s requirements.
              </p>
              <p className="aps-lead">
                It stands as a beacon of excellence in the global fashion manufacturing landscape.
                With state-of-the-art production facilities and a commitment to quality that knows no bounds, we have
                established ourselves as a trusted partner for leading fashion brands worldwide.
              </p>
              <p className="aps-lead">
                Our journey began with a simple vision: to create garments that not only meet but exceed the expectations
                of the most discerning customers. Today, that vision has evolved into a comprehensive manufacturing ecosystem
                that combines traditional craftsmanship with cutting-edge technology.
              </p>
              <ul className="ap-about__checks">
                <li><i className="fas fa-check" /> Own multi-plan building with all modern facilities</li>
                <li><i className="fas fa-check" /> Vislon, Nylon &amp; Metal zippers as per buyer&apos;s requirements</li>
                <li><i className="fas fa-check" /> Trusted partner for leading global fashion brands</li>
              </ul>
              <Link to="/cza/products" className="aps-btn aps-btn--primary">
                View Our Products <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= PRODUCTS ================= */}
        <section className="ap-section ap-section--alt">
          <div className="aps-wrap">
            <div className="ap-head-split cg-reveal">
              <div>
                <span className="aps-eyebrow">Our Products</span>
                <h2 className="aps-title">Zippers, tapes, cords &amp; trims</h2>
                <p className="aps-lead">Click any product to see its full specifications and request a quote.</p>
              </div>
              <Link to="/cza/products" className="aps-btn aps-btn--outline">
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
        <section className="ap-section ap-section--dark">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Production Capacity</span>
              <h2 className="aps-title">Our daily manufacturing capabilities</h2>
            </div>
            <div className="ap-capgrid">
              {CAPACITY.map((c, i) => (
                <div key={c.product} className="ap-capgrid__card cg-reveal" style={{ '--cg-delay': `${(i % 4) * 0.06}s` }}>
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

            <div className="ap-clients ap-clients--4">
              {CLIENTS.map((c, i) => (
                <div
                  key={c.name}
                  className="ap-client cg-reveal"
                  style={{ '--cg-delay': `${(i % 4) * 0.05}s` }}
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
              <h2 className="aps-title">Meet the visionary leaders behind Convince Zipper &amp; Accessories Ltd.</h2>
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
              <p>Let&apos;s discuss how we can help with your zipper &amp; accessories needs.</p>
            </div>
            <div className="ap-cta__actions">
              <Link to="/cza/contact" className="aps-btn aps-btn--light">
                Contact Us <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cza/buyers" className="aps-btn aps-btn--ghost">Our Buyers</Link>
            </div>
          </div>
        </section>
      </div>
    </Base2>
  );
};

export default Zippers;
