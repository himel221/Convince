// dyeing.jsx - Convince Dyeing Industries Home (Convince Group / Apparels er design)
import React from 'react';
import { Link } from 'react-router-dom';
import Base3 from './base3.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import CountUp from '../../CountUp.jsx';
import '../concern/home.css';
import '../corporate.css';
import '../home/home-page.css';
import '../reveal.css';
import {
  IMG, GLANCE, ProductsSection, CapacitySection, BuyersMarqueeSection, CtaSection,
} from './sections.jsx';

const HIGHLIGHTS = [
  { icon: 'fa-gears', title: 'German & Japanese technology', text: 'Modern dyeing and finishing lines for consistent results.' },
  { icon: 'fa-flask', title: 'In-house laboratory', text: 'Precise shade matching and testing for every batch.' },
  { icon: 'fa-certificate', title: 'Certified quality', text: 'Working to ISO, OEKO-TEX and GOTS standards.' },
];

const Dyeing = () => {
  useReveal();

  return (
    <Base3 flush>
      <div className="aps-page ap-page rv-page">
        {/* ================= HERO ================= */}
        <HeroSlider
          label="Convince Dyeing Industries Ltd."
          slides={['Dyeing1.jpg', 'disperse-dyeing.webp', 'blended-yarn-dyeing.webp', 'germents.jpg']}
          eyebrow="Convince Dyeing Industries  ·  A Convince Group Company"
          sentence={['Precise colour,', 'in every shade we dye.']}
          lead="Yarn, fabric and garment dyeing on the latest German and Japanese technology, to ISO, OEKO-TEX and GOTS standards."
          actions={(
            <>
              <Link to="/cdl/products" className="cg-btn cg-btn--light">
                View Services <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cdl/contact" className="cg-btn cg-btn--ghost">Request a Quote</Link>
            </>
          )}
          tags={['Yarn Dyeing', 'Fabric Dyeing', 'Garment Dyeing', 'Finishing']}
          size="full"
          interval={3000}
          wave="#f4f4f4"
        />

        {/* ================= AT A GLANCE ================= */}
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
              <span className="cg-eyebrow">Welcome to Convince Dyeing</span>
              <h2 className="cg-title">Bringing colour to life for global textile leaders</h2>
              <p className="cg-lead">
                Convince Dyeing Industries delivers consistent, high-quality yarn, fabric and garment dyeing with
                responsible processes and on-time delivery for leading fashion brands.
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
              <Link to="/cdl/about" className="cg-btn cg-btn--dark">
                More About Us <i className="fas fa-arrow-right" />
              </Link>
            </div>
            <div className="hm-intro__media cg-reveal" style={{ '--cg-delay': '0.15s' }}>
              <img src={IMG('dyeing.jpg')} alt="Yarn dyeing at Convince Dyeing Industries" />
              <div className="hm-intro__est">
                <span>Experience</span>
                <strong>20+ yrs</strong>
              </div>
            </div>
          </div>
        </section>

        <ProductsSection />
        <CapacitySection />
        <BuyersMarqueeSection />

        <CtaSection />
      </div>
    </Base3>
  );
};

export default Dyeing;
