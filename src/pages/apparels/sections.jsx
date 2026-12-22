// sections.jsx - Convince Apparels er page gulor shared section (Home, About Us, Sustainability)
// Data o ekhanei; page gulo shudhu proyojon moto section bosay.
import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Marquee from '../../Marquee.jsx';
import ProductModal from '../products/ProductModal.jsx';
import CountUp from '../../CountUp.jsx';
import { ALL_PRODUCTS } from '../products/productsData.js';
import '../corporate.css';
import '../about/about-page.css';

export const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

// Image load na hole simple placeholder
const fallback = (text, width = 300, height = 240) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='${width}' height='${height}' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='${width > 200 ? 18 : 14}' fill='%2364748b' text-anchor='middle' dy='.3em'%3E${encodeURIComponent(text)}%3C/text%3E%3C/svg%3E`;

const onImgError = (text, w, h) => (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = fallback(text, w, h);
};

export const STATS = [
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


export const AboutSection = ({ cta = { to: '/cal/products', label: 'View Our Products' } }) => {
  return (
    <>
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
          <Link to={cta.to} className="aps-btn aps-btn--primary">
            {cta.label} <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
    </>
  );
};

// Vision / Mission / Values: Convince Group er About page er moto (kalo section, 2 card + value gulo)
const VALUES = [
  { icon: 'fa-scale-balanced', title: 'Integrity', text: 'We uphold the highest standards of honesty and ethics in everything we do.' },
  { icon: 'fa-user-tie', title: 'Professionalism', text: 'We bring skill, discipline and care to every order we handle.' },
  { icon: 'fa-clipboard-check', title: 'Accountability', text: 'We take ownership of quality, cost and on-time delivery.' },
  { icon: 'fa-handshake', title: 'Trust', text: 'We build long-term partnerships with our buyers and our people.' },
];

export const PillarsSection = () => {
  const vision = PILLARS.find((p) => p.key === 'vision');
  const mission = PILLARS.find((p) => p.key === 'mission');
  return (
    <section className="cg-section cg-section--dark ab-vm">
      <div className="cg-wrap">
        <div className="cg-head cg-head--center cg-reveal">
          <span className="cg-eyebrow">Our Purpose</span>
          <h2 className="cg-title">Vision, Mission &amp; Values</h2>
        </div>

        <div className="ab-vm__grid">
          <article className="ab-vm__card cg-reveal">
            <div className="ab-vm__label"><i className="fas fa-eye" /> Our Vision</div>
            <p>{vision.text}</p>
          </article>
          <article className="ab-vm__card ab-vm__card--light cg-reveal" style={{ '--cg-delay': '0.12s' }}>
            <div className="ab-vm__label"><i className="fas fa-bullseye" /> Our Mission</div>
            <p>{mission.text}</p>
          </article>
        </div>

        <h3 className="ab-values__title cg-reveal">Our Core Values</h3>
        <div className="ab-values ab-values--4">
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
};

// Home er product slider: click korle ei page ei details popup (Convince Group er moto)
const APPAREL_PRODUCTS = ALL_PRODUCTS.filter((p) => p.categoryId === 'apparels' && p.img);

export const ProductsSection = () => {
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);
  const onCardKey = (fn) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };
  const n = APPAREL_PRODUCTS.length;
  return (
    <>
    {/* ================= PRODUCTS ================= */}
    <section className="ap-section">
      <div className="aps-wrap">
        <div className="ap-head-split cg-reveal">
          <div>
            <span className="aps-eyebrow">Our Products</span>
            <h2 className="aps-title">Premium knitwear for global brands</h2>
            <p className="aps-lead">Sweaters, cardigans, pullovers and vests. Click any product to see its details.</p>
          </div>
          <Link to="/cal/products" className="aps-btn aps-btn--outline">
            View All Products <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </div>

      <Marquee wrapClassName="cg-reveal" className="ap-products" trackClassName="ap-products__track" duration={45} label="Our products">
          {[...APPAREL_PRODUCTS, ...APPAREL_PRODUCTS].map((p, i) => (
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

    {/* Product details popup (Convince Group er Products / Home er moto) */}
    <ProductModal product={selected} onClose={closeModal} />
    </>
  );
};

// "45,000 Pcs" er moto lekhar number ta count-up hoy (screen e ashle), baki lekha thik thake
const Num = ({ text }) => {
  const m = /^([\d,]+)(.*)$/.exec(text);
  if (!m) return text;
  return <CountUp value={Number(m[1].replace(/,/g, ''))} suffix={m[2]} />;
};

export const CapacitySection = () => {
  return (
    <>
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
              <span><Num text="200 Sets" /> total</span>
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
                      <td><Num text={m.sets} /></td>
                      <td><Num text={m.day} /></td>
                    </tr>
                  ))}
                  <tr className="ap-table__total">
                    <td>Total</td>
                    <td />
                    <td><Num text="200 Sets" /></td>
                    <td><Num text="4,400 Pcs" /></td>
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
                  <strong><Num text={m.month} /></strong>
                </div>
              ))}
            </div>
            <div className="ap-monthly__total">
              <span>Total Monthly Production</span>
              <strong><Num text="132,000 Pcs" /></strong>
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
                  <strong><Num text={l.value} /></strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export const FourRSection = () => {
  return (
    <>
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

      </div>
    </section>
    </>
  );
};

export const TeamSection = () => {
  return (
    <>
    {/* ================= TEAM ================= */}
    <section className="ap-section">
      <div className="aps-wrap">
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
    </>
  );
};

// Buyer der logo bam theke dane chole (Convince Group er buyers strip er moto)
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
          to="/cal/buyers"
          className="hm-buyer"
          aria-hidden={i >= CLIENTS.length}
          tabIndex={i >= CLIENTS.length ? -1 : 0}
        >
          <span className="hm-buyer__logo"><img src={c.logo} alt="" loading="lazy" /></span>
          <strong>{c.name}</strong>
        </Link>
      ))}
    </Marquee>
  </section>
);

export const CertificationsSection = () => {
  return (
    <>
    {/* ================= CERTIFICATIONS ================= */}
    <section className="ap-section" id="certifications">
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
    </>
  );
};

export const EthicsSection = () => {
  return (
    <>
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
    </>
  );
};

export const DirectorsSection = () => {
  return (
    <>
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
    </>
  );
};

export const CtaSection = () => {
  return (
    <>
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
    </>
  );
};

