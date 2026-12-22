// sections.jsx - Convince Zipper & Accessories er page gulor shared section
// (Home, About Us, Sustainability). Convince Group / Apparels er design follow kore.
import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Marquee from '../../Marquee.jsx';
import CountUp from '../../CountUp.jsx';
import ProductModal from '../products/ProductModal.jsx';
import { ALL_PRODUCTS } from '../products/productsData.js';
import '../corporate.css';
import '../about/about-page.css';

export const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

// Image load na hole simple placeholder
const fallback = (text, width = 300, height = 240) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='${width}' height='${height}' fill='%23f2f2f2'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='${width > 200 ? 18 : 14}' fill='%235f5f5f' text-anchor='middle' dy='.3em'%3E${encodeURIComponent(text)}%3C/text%3E%3C/svg%3E`;

const onImgError = (text, w, h) => (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = fallback(text, w, h);
};

const PRODUCT_CATEGORY = 'ZIPPER & ACCESSORIES';

// Home er "At a glance" (Convince Group er moto row; number count-up hoy)
export const GLANCE = [
  { value: 25, suffix: '+', label: 'Years of excellence', sub: 'Established 2001' },
  { value: 150, suffix: '+', label: 'Skilled workers', sub: 'Zippers · Tapes · Trims' },
  { value: 8, suffix: '+', label: 'Global clients', sub: 'Europe · USA · Asia' },
  { value: 10, suffix: 'K+', label: 'Daily production', sub: 'Zippers & accessories' },
];

const CAPACITY = [
  { product: 'Vislon/Plastic Zipper', capacity: '4,000 dz', icon: 'fa-grip-lines-vertical' },
  { product: 'Nylon Zipper', capacity: '8,000 dz', icon: 'fa-bolt' },
  { product: 'Metal Zipper', capacity: '8,000 dz', icon: 'fa-gear' },
  { product: 'Gum Tape', capacity: '5,000 roll', icon: 'fa-tape' },
  { product: 'Elastic', capacity: '1,400 roll', icon: 'fa-arrows-left-right' },
  { product: 'Draw String', capacity: '55,000 mtr', icon: 'fa-link' },
  { product: 'Draw Cord', capacity: '30,000 mtr', icon: 'fa-plug' },
  { product: 'Inter Lining', capacity: '100,000 yds', icon: 'fa-ruler-horizontal' },
  { product: 'PVC Sheet', capacity: '1.50 mt', icon: 'fa-scroll' },
  { product: 'Poly Bag', capacity: '6,800 lbs', icon: 'fa-bag-shopping' },
  { product: 'Metal (zinc/Copper)', capacity: '161 mt', icon: 'fa-industry' },
  { product: 'Sewing Thread', capacity: '6,000 cone', icon: 'fa-circle-dot' },
];

const CLIENTS = [
  { name: 'ATLAS', logo: IMG('ATLAS.png') },
  { name: 'BONPRIX', logo: IMG('BONPRIX.png') },
  { name: 'FIFTY FACTORY', logo: IMG('FIFTY FACTORY.jpg') },
  { name: 'LA REDOUTE', logo: IMG('la.png') },
  { name: 'LONSDALE', logo: IMG('londsale.png') },
  { name: 'SMYK', logo: IMG('smyk.png') },
  { name: 'SPRING FIELD', logo: IMG('springfield.jpg') },
  { name: 'SERGENT MAJOR', logo: IMG('sergentmajor.png') },
];

const CAPABILITIES = [
  { icon: 'fa-industry', title: 'State-of-the-art facility', text: 'Our own multi-storey building with modern machinery and quality control systems.' },
  { icon: 'fa-flask', title: 'Quality testing lab', text: 'In-house testing so every zipper and trim meets international standards.' },
  { icon: 'fa-palette', title: 'Custom solutions', text: 'Custom colours, sizes, pullers and specifications to match your requirements.' },
  { icon: 'fa-certificate', title: 'Certified quality', text: 'Zippers certified by leading testing institutions such as SGS and OEKO-TEX.' },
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

/* ================= ABOUT ================= */
export const AboutSection = ({ cta = { to: '/cza/products', label: 'View Our Products' } }) => (
  <section className="ap-section">
    <div className="aps-wrap ap-about">
      <div className="ap-about__media cg-reveal">
        <div className="ap-about__img ap-about__img--main">
          <img src={IMG('zipper.jpg')} alt="Zippers made by Convince Zipper & Accessories" loading="lazy" />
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
        <h2 className="aps-title">Leading the way in zipper &amp; accessories manufacturing</h2>
        <p className="aps-lead">
          Convince Zipper &amp; Accessories Ltd. was established in 2001 in its own multi-storey building with all
          modern facilities built around buyers&apos; requirements. We manufacture and export quality zippers
          (vislon, nylon and metal), elastic, gum tape, twill tape, draw strings and draw cords to each
          buyer&apos;s specification.
        </p>
        <p className="aps-lead">
          With state-of-the-art production and a commitment to quality, we have become a trusted partner for
          leading fashion brands worldwide.
        </p>
        <ul className="ap-about__checks">
          <li><i className="fas fa-check" /> Own multi-storey building with all modern facilities</li>
          <li><i className="fas fa-check" /> Vislon, nylon &amp; metal zippers made to buyer requirements</li>
          <li><i className="fas fa-check" /> Certified by SGS and OEKO-TEX</li>
        </ul>
        <Link to={cta.to} className="aps-btn aps-btn--primary">
          {cta.label} <i className="fas fa-arrow-right" />
        </Link>
      </div>
    </div>
  </section>
);

/* ================= VISION / MISSION / VALUES (Convince Group er About er design) ================= */
const VALUES = [
  { icon: 'fa-scale-balanced', title: 'Integrity', text: 'We uphold the highest standards of honesty and ethical behaviour in everything we do.' },
  { icon: 'fa-handshake-angle', title: 'Respect', text: 'We treat everyone with dignity and appreciate diverse perspectives.' },
  { icon: 'fa-circle-check', title: 'Keeping Promises', text: 'We deliver on our commitments and take responsibility for our actions.' },
  { icon: 'fa-users', title: 'Team Work', text: 'We collaborate to achieve shared goals and celebrate collective success.' },
  { icon: 'fa-seedling', title: 'Growth', text: 'We continuously learn, innovate and strive for professional development.' },
];

export const PillarsSection = () => (
  <section className="cg-section cg-section--dark ab-vm">
    <div className="cg-wrap">
      <div className="cg-head cg-head--center cg-reveal">
        <span className="cg-eyebrow">Our Purpose</span>
        <h2 className="cg-title">Vision, Mission &amp; Values</h2>
      </div>

      <div className="ab-vm__grid">
        <article className="ab-vm__card cg-reveal">
          <div className="ab-vm__label"><i className="fas fa-eye" /> Our Vision</div>
          <p>
            To be a globally respected industrial conglomerate, delivering integrated excellence across
            textiles and technology to drive sustainable growth and innovation.
          </p>
        </article>
        <article className="ab-vm__card ab-vm__card--light cg-reveal" style={{ '--cg-delay': '0.12s' }}>
          <div className="ab-vm__label"><i className="fas fa-bullseye" /> Our Mission</div>
          <p>
            To manufacture and export quality zippers (vislon, nylon and metal), elastic, gum tape, twill tape,
            draw strings and draw cords, exactly as our buyers require.
          </p>
        </article>
      </div>

      <h3 className="ab-values__title cg-reveal">Our Core Values</h3>
      <div className="ab-values">
        {VALUES.map((v, i) => (
          <div key={v.title} className="ab-value cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
            <i className={`fas ${v.icon}`} />
            <h4>{v.title}</h4>
            <p>{v.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ================= CAPABILITIES ================= */
export const CapabilitiesSection = () => (
  <section className="ap-section ap-section--alt">
    <div className="aps-wrap">
      <div className="aps-head aps-head--center cg-reveal">
        <span className="aps-eyebrow">Why Convince Zipper</span>
        <h2 className="aps-title">Built for quality, made to your specification</h2>
      </div>
      <div className="ap-4r">
        {CAPABILITIES.map((c, i) => (
          <article key={c.title} className="ap-4r__card cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
            <span className="ap-4r__icon"><i className={`fas ${c.icon}`} /></span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ================= PRODUCTS (click -> ei page ei details popup) ================= */
const ZIPPER_PRODUCTS = ALL_PRODUCTS.filter((p) => p.categoryId === 'zipper' && p.img);

export const ProductsSection = () => {
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);
  const onCardKey = (fn) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };
  const n = ZIPPER_PRODUCTS.length;
  return (
    <>
      <section className="ap-section">
        <div className="aps-wrap">
          <div className="ap-head-split cg-reveal">
            <div>
              <span className="aps-eyebrow">Our Products</span>
              <h2 className="aps-title">Zippers, tapes, cords &amp; trims</h2>
              <p className="aps-lead">Click any product to see its details and request a quote.</p>
            </div>
            <Link to="/cza/products" className="aps-btn aps-btn--outline">
              View All Products <i className="fas fa-arrow-right" />
            </Link>
          </div>
        </div>

        <Marquee wrapClassName="cg-reveal" className="ap-products" trackClassName="ap-products__track" duration={45} label="Our products">
          {[...ZIPPER_PRODUCTS, ...ZIPPER_PRODUCTS].map((p, i) => (
            <div
              key={`${p.code}-${i}`}
              className="ap-product"
              role="button"
              tabIndex={i < n ? 0 : -1}
              aria-hidden={i >= n}
              aria-label={`View details: ${p.name}`}
              onClick={() => setSelected(p)}
              onKeyDown={onCardKey(() => setSelected(p))}
            >
              <div className="ap-product__img">
                <img src={IMG(p.img)} alt={p.name} loading="lazy" onError={onImgError(p.name, 300, 240)} />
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

      <ProductModal product={selected} onClose={closeModal} />
    </>
  );
};

/* ================= PRODUCTION CAPACITY (value count-up) ================= */
// "8,000 dz" -> 8000 count-up + " dz". Doshomik (1.50 mt) hole lekha jemon ache temon.
const Num = ({ text }) => {
  const m = /^([\d,]+)(\s.*)$/.exec(text);
  if (!m) return text;
  return <CountUp value={Number(m[1].replace(/,/g, ''))} suffix={m[2]} />;
};

export const CapacitySection = () => (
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
              <strong><Num text={c.capacity} /></strong>
            </div>
            <span className="ap-capgrid__badge">Per Day</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ================= BUYERS (logo bam theke dane chole, Convince Group er moto) ================= */
export const BuyersMarqueeSection = () => (
  <section className="cg-section cg-section--alt hm-buyers">
    <div className="cg-wrap">
      <div className="aps-head aps-head--center cg-reveal">
        <span className="aps-eyebrow">Our Buyers</span>
        <h2 className="aps-title">Trusted by leading fashion brands worldwide</h2>
      </div>
    </div>
    <Marquee
      className="hm-marquee"
      trackClassName="hm-marquee__track hm-buyers__track"
      direction="ltr"
      duration={45}
      label="Our buyers"
    >
      {[...CLIENTS, ...CLIENTS].map((c, i) => (
        <Link
          key={`${c.name}-${i}`}
          to="/cza/buyers"
          className="hm-buyer"
          aria-hidden={i >= CLIENTS.length}
          tabIndex={i >= CLIENTS.length ? -1 : 0}
        >
          <span className="hm-buyer__logo"><img src={encodeURI(c.logo)} alt="" loading="lazy" /></span>
          <strong>{c.name}</strong>
        </Link>
      ))}
    </Marquee>
  </section>
);

/* ================= BOARD OF DIRECTORS ================= */
export const DirectorsSection = () => (
  <section className="ap-section">
    <div className="aps-wrap">
      <div className="aps-head aps-head--center cg-reveal">
        <span className="aps-eyebrow">Board of Directors</span>
        <h2 className="aps-title">Meet the leaders behind Convince Zipper &amp; Accessories Ltd.</h2>
      </div>
      <div className="ap-directors">
        {DIRECTORS.map((d, i) => (
          <article key={d.name} className="ap-director cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
            <div className="ap-director__img">
              <img src={d.image} alt={d.name} loading="lazy" />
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
);

/* ================= CTA ================= */
export const CtaSection = () => (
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
);
