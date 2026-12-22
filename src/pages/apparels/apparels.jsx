// apparels.jsx - Convince Apparels Home (Convince Group er design: hero, at a glance, welcome ...)
import React from 'react';
import { Link } from 'react-router-dom';
import Base from './base1.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import CountUp from '../../CountUp.jsx';
import '../concern/home.css';
import '../corporate.css';
import '../home/home-page.css';
import '../reveal.css';
import {
  IMG, ProductsSection, CapacitySection, FourRSection, BuyersMarqueeSection, CtaSection,
} from './sections.jsx';

// At a glance (Convince Group er moto row): value number hole count-up hoy
const GLANCE = [
  { value: 25, suffix: '+', label: 'Years of excellence', sub: 'Export knitwear' },
  { value: 5000, suffix: '+', label: 'Skilled workers', sub: 'Knitting · Linking · Finishing' },
  { value: 8, suffix: '+', label: 'Global clients', sub: 'UK · Germany · Italy · Spain' },
  { value: 100, suffix: 'K+', label: 'Daily production', sub: 'Pieces per day' },
];

const HIGHLIGHTS = [
  { icon: 'fa-gears', title: 'Fully automated', text: 'Jacquard-based knitting on 200 machine sets.' },
  { icon: 'fa-earth-europe', title: '100% export-oriented', text: 'Knitwear for international fashion brands.' },
  { icon: 'fa-certificate', title: 'Certified & compliant', text: 'amfori BSCI, ISO and recycled / organic content standards.' },
];

const Apparels = () => {
  useReveal();

  return (
    <Base flush>
      <div className="aps-page ap-page rv-page">
        {/* ================= HERO ================= */}
        <HeroSlider
          label="Convince Apparels Ltd."
          slides={['pullovers.jpg', 'appreal.jpg', 'sweater2.jpg', 'tshirt2.jpg']}
          eyebrow="Convince Apparels Ltd.  ·  A Convince Group Company"
          sentence={['Premium knitwear,', 'made for global fashion brands.']}
          lead="Fully automated, Jacquard-based production of sweaters, cardigans, pullovers and vests, 100% export-oriented."
          actions={(
            <>
              <Link to="/cal/products" className="cg-btn cg-btn--light">
                View Products <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cal/contact" className="cg-btn cg-btn--ghost">Request a Quote</Link>
            </>
          )}
          tags={['Sweaters', 'Cardigans', 'Pullovers', 'Vests']}
          size="full"
          interval={3000}
          wave="#f4f4f4"
        />

        {/* ================= AT A GLANCE (hero er thik niche) ================= */}
        <section className="hm-glance" aria-label="At a glance">
          <div className="cg-wrap hm-glance__grid">
            {GLANCE.map((s, i) => (
              <div key={s.label} className="hm-glance__stat cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
                <div className="hm-glance__num"><CountUp value={s.value} suffix={s.suffix} /></div>
                <div className="hm-glance__label">{s.label}</div>
                <div className="hm-glance__sub">{s.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= WELCOME ================= */}
        <section className="cg-section">
          <div className="cg-wrap hm-intro">
            <div className="hm-intro__text cg-reveal">
              <span className="cg-eyebrow">Welcome to Convince Apparels</span>
              <h2 className="cg-title">Premium knitwear, built on automation and craftsmanship</h2>
              <p className="cg-lead">
                Convince Apparels combines state-of-the-art production with traditional craftsmanship,
                a trusted partner for leading fashion brands around the world.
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
              <Link to="/cal/about" className="cg-btn cg-btn--dark">
                More About Us <i className="fas fa-arrow-right" />
              </Link>
            </div>
            <div className="hm-intro__media cg-reveal" style={{ '--cg-delay': '0.15s' }}>
              <img src={IMG('sweater.jpg')} alt="Knitwear produced by Convince Apparels" />
              <div className="hm-intro__est">
                <span>Established</span>
                <strong>1988</strong>
              </div>
            </div>
          </div>
        </section>

        <ProductsSection />
        <CapacitySection />
        <FourRSection />
        <BuyersMarqueeSection />

        <CtaSection />
      </div>
    </Base>
  );
};

export default Apparels;
