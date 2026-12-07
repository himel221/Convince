import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Base from '../base.jsx';
import useReveal from '../useReveal.js';
import { ALL_PRODUCTS } from '../products/productsData.js';
import './home.css'; // purono global class (onno page o use kore) - rakha holo
import '../corporate.css';
import './home-page.css';
import Marquee from '../../Marquee.jsx';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + encodeURI(name);

const COMPANIES = [
  {
    no: '01',
    name: 'Convince Apparels Ltd.',
    short: 'Apparels',
    img: 'sweater1.jpg',
    icon: 'fa-shirt',
    link: '/cal',
    tagline: 'Export-quality knitwear on fully automated Jacquard machines.',
    desc: 'Sweaters, pullovers, cardigans, ponchos and vests for leading global fashion brands.',
  },
  {
    no: '02',
    name: 'Convince Zipper & Accessories Ltd.',
    short: 'Zipper & Accessories',
    img: 'zipper.jpg',
    icon: 'fa-grip-lines-vertical',
    link: '/cza',
    tagline: 'Vislon, nylon and metal zippers certified by SGS and OEKO-TEX.',
    desc: 'Vertically integrated zipper production plus tapes, cords and garment trims.',
  },
  {
    no: '03',
    name: 'Convince Dyeing Industries Ltd.',
    short: 'Dyeing',
    img: 'dyeing.jpg',
    icon: 'fa-palette',
    link: '/cdl',
    tagline: 'Vibrant, consistent colour with 40,000 lbs/day capacity.',
    desc: 'Acrylic yarn dyeing backed by a modern laboratory and strict shade control.',
  },
  {
    no: '04',
    name: 'Convince Computer Ltd.',
    short: 'Computer',
    img: 'CCL.jpg',
    icon: 'fa-laptop-code',
    link: '/ccl',
    tagline: 'ERP and custom software that runs modern businesses.',
    desc: 'HR, payroll, access control and enterprise solutions for every type of business.',
  },
];

const STATS = [
  { value: 35, suffix: '+', label: 'Years of Excellence', icon: 'fa-award' },
  { value: 4, suffix: '', label: 'Strategic Units', icon: 'fa-industry' },
  { value: 25, suffix: '+', label: 'Export Countries', icon: 'fa-earth-asia' },
  { value: 8000, suffix: '+', label: 'Skilled Employees', icon: 'fa-users' },
];

const HIGHLIGHTS = [
  { icon: 'fa-link', title: 'Vertically integrated', text: 'From dyed yarn to finished garment, under one group.' },
  { icon: 'fa-certificate', title: 'Certified quality', text: 'Internationally recognised compliance and testing.' },
  { icon: 'fa-earth-asia', title: 'Global partners', text: 'Trusted by fashion brands in 25+ countries.' },
];

const SUS_PILLARS = [
  { icon: 'fa-solar-panel', title: 'Energy', text: 'Lower CO₂ through efficient machinery' },
  { icon: 'fa-droplet', title: 'Water', text: 'Less water, treated before discharge' },
  { icon: 'fa-recycle', title: 'Recycling', text: 'Waste reuse & recycled fibres' },
];

const NEWS = [
  { title: 'BAYLA Ceremony', tag: 'Recognition', image: 'growth.jpg' },
  { title: 'Interview on News24', tag: 'Media', image: 'news24.jpg' },
  { title: 'BGAPMEA Meeting', tag: 'Industry', image: 'meeting.jpg' },
  { title: 'Garmentech 2020', tag: 'Exhibition', image: 'tech.jpg' },
];

// Products marquee: protita category theke kichu product (image ache emon)
const FEATURED = ['apparels', 'zipper', 'dyeing', 'software']
  .flatMap((id) => ALL_PRODUCTS.filter((p) => p.categoryId === id && p.img).slice(0, 4));

/* Number count-up jokhon screen e ase */
const CountUp = ({ value, suffix }) => {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1600;
      const tick = (t) => {
        const p = Math.min(Math.max((t - start) / dur, 0), 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
};

const Home = () => {
  useReveal();
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = COMPANIES.length;

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setSlide((s) => (s + 1) % total), 6000);
    return () => clearInterval(id);
  }, [paused, total, slide]);

  const hero = (
    <section
      className="hm-hero"
      aria-roledescription="carousel"
      aria-label="Convince Group companies"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {COMPANIES.map((c, i) => (
        <div key={c.no} className={`hm-slide ${i === slide ? 'is-active' : ''}`} aria-hidden={i !== slide}>
          <img className="hm-slide__img" src={IMG(c.img)} alt={c.name} />
          <div className="hm-slide__shade" />
          <div className="cg-wrap hm-slide__content">
            <span className="cg-eyebrow">Convince Group · {c.short}</span>
            <h1 className="hm-slide__title">{c.name}</h1>
            <p className="hm-slide__text">{c.tagline}</p>
            <div className="cg-hero__actions">
              <Link to={c.link} className="cg-btn cg-btn--light" tabIndex={i === slide ? 0 : -1}>
                Explore Company <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/contact" className="cg-btn cg-btn--ghost" tabIndex={i === slide ? 0 : -1}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      ))}

    </section>
  );

  return (
    <Base hero={hero} flush>
      <div className="cg-page hm-page">
        {/* ---------- Welcome / short intro ---------- */}
        <section className="cg-section">
          <div className="cg-wrap hm-intro">
            <div className="hm-intro__text cg-reveal">
              <span className="cg-eyebrow">Welcome to Convince Group</span>
              <h2 className="cg-title">A diversified industrial group, building excellence since 1988</h2>
              <p className="cg-lead">
                Convince Group brings together ready-made garments, garment accessories, yarn dyeing
                and ICT. One group with one standard of quality, serving buyers around the world.
              </p>
              <ul className="hm-highlights">
                {HIGHLIGHTS.map((h) => (
                  <li key={h.title}>
                    <i className={`fas ${h.icon}`} />
                    <div>
                      <strong>{h.title}</strong>
                      <span>{h.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="cg-btn cg-btn--dark">
                More About Us <i className="fas fa-arrow-right" />
              </Link>
            </div>
            <div className="hm-intro__media cg-reveal" style={{ '--cg-delay': '0.15s' }}>
              <img src={IMG('germents.jpg')} alt="Garment production at Convince Group" />
              <div className="hm-intro__est">
                <span>Established</span>
                <strong>1988</strong>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Companies ---------- */}
        <section className="cg-section cg-section--alt">
          <div className="cg-wrap">
            <div className="cg-head cg-head--split cg-reveal">
              <div>
                <span className="cg-eyebrow">Our Companies</span>
                <h2 className="cg-title">Four specialists, one group</h2>
                <p className="cg-lead">Explore the companies that make up Convince Group.</p>
              </div>
              <Link to="/companies" className="cg-btn cg-btn--outline">
                All Companies <i className="fas fa-arrow-right" />
              </Link>
            </div>
            <div className="hm-companies">
              {COMPANIES.map((c, i) => (
                <Link key={c.no} to={c.link} className="hm-company cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
                  <div className="hm-company__img">
                    <img src={IMG(c.img)} alt={c.name} loading="lazy" />
                    <span className="hm-company__no">{c.no}</span>
                  </div>
                  <div className="hm-company__body">
                    <span className="hm-company__icon"><i className={`fas ${c.icon}`} /></span>
                    <h3>{c.name}</h3>
                    <p>{c.desc}</p>
                    <span className="hm-company__more">Explore <i className="fas fa-arrow-right" /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- At a glance ---------- */}
        <section className="cg-section cg-section--dark hm-glance">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">At a Glance</span>
              <h2 className="cg-title">Numbers that define us</h2>
            </div>
            <div className="cg-stats">
              {STATS.map((s, i) => (
                <div key={s.label} className="cg-stat cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <i className={`fas ${s.icon} hm-stat__icon`} />
                  <div className="cg-stat__num"><CountUp value={s.value} suffix={s.suffix} /></div>
                  <div className="cg-stat__label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Products ---------- */}
        <section className="cg-section hm-products">
          <div className="cg-wrap">
            <div className="cg-head cg-head--split cg-reveal">
              <div>
                <span className="cg-eyebrow">Our Products</span>
                <h2 className="cg-title">Made by Convince, worn and used worldwide</h2>
              </div>
              <Link to="/products" className="cg-btn cg-btn--dark">
                View All Products <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>
          <Marquee className="hm-marquee" trackClassName="hm-marquee__track" duration={60} label="Featured products">
              {[...FEATURED, ...FEATURED].map((p, i) => (
                <Link
                  key={`${p.code}-${i}`}
                  to={p.link}
                  className="hm-product"
                  aria-hidden={i >= FEATURED.length}
                  tabIndex={i >= FEATURED.length ? -1 : 0}
                >
                  <div className="hm-product__img">
                    <img src={process.env.PUBLIC_URL + '/images/' + encodeURI(p.img)} alt={p.name} loading="lazy" />
                  </div>
                  <div className="hm-product__body">
                    <span>{p.categoryName}</span>
                    <h3>{p.name}</h3>
                  </div>
                </Link>
              ))}
            </Marquee>
        </section>

        {/* ---------- Sustainability (short) -> /sustainability ---------- */}
        <section className="cg-section cg-section--alt">
          <div className="cg-wrap hm-sus">
            <div className="hm-sus__media cg-reveal">
              <img src={IMG('sus-hero.jpg')} alt="Sustainability at Convince Group" loading="lazy" />
              <div className="hm-sus__badge">
                <i className="fas fa-leaf" />
                <span>Certified recycled &amp;<br />organic programmes</span>
              </div>
            </div>
            <div className="hm-sus__text cg-reveal" style={{ '--cg-delay': '0.12s' }}>
              <span className="cg-eyebrow">Sustainability</span>
              <h2 className="cg-title">Growing responsibly, for people and planet</h2>
              <p className="cg-lead">
                We believe great manufacturing must also be responsible manufacturing. Across our
                companies we invest in cleaner processes, safer workplaces and sustainable materials.
              </p>
              <div className="hm-sus__pillars">
                {SUS_PILLARS.map((p) => (
                  <div key={p.title}>
                    <i className={`fas ${p.icon}`} />
                    <strong>{p.title}</strong>
                    <span>{p.text}</span>
                  </div>
                ))}
              </div>
              <Link to="/sustainability" className="cg-btn cg-btn--dark">
                Our Sustainability Approach <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="cg-section cg-section--tight">
          <div className="cg-wrap">
            <div className="cg-cta cg-reveal">
              <div>
                <h2>Looking for a reliable manufacturing partner?</h2>
                <p>Talk to our team about knitwear, zippers and trims, dyeing capacity or business software.</p>
              </div>
              <div className="cg-cta__actions">
                <Link to="/contact" className="cg-btn cg-btn--light">
                  Get in Touch <i className="fas fa-arrow-right" />
                </Link>
                <Link to="/about" className="cg-btn cg-btn--ghost">About Us</Link>
              </div>
            </div>
          </div>
        </section>
        {/* ---------- News & events (footer er thik upore) ---------- */}
        <section className="cg-section cg-section--alt hm-news-section">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">News &amp; Events</span>
              <h2 className="cg-title">Latest from Convince Group</h2>
            </div>
            <div className="hm-news">
              {NEWS.map((n, i) => (
                <article key={n.title} className={`hm-news__card cg-reveal ${i === 0 ? 'hm-news__card--lead' : ''}`} style={{ '--cg-delay': `${i * 0.08}s` }}>
                  <img src={IMG(n.image)} alt={n.title} loading="lazy" />
                  <div className="hm-news__shade" />
                  <div className="hm-news__body">
                    <span>{n.tag}</span>
                    <h3>{n.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

      </div>
    </Base>
  );
};

export default Home;
