// zippers.jsx - Convince Zipper & Accessories Home (Convince Group / Apparels er design)
import React from 'react';
import { Link } from 'react-router-dom';
import Base2 from './base2.jsx';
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
  { icon: 'fa-grip-lines-vertical', title: 'Complete zipper range', text: 'Vislon, nylon and metal zippers made to buyer specification.' },
  { icon: 'fa-layer-group', title: 'Trims under one roof', text: 'Elastic, tapes, draw strings, cords, interlining, thread and packaging.' },
  { icon: 'fa-certificate', title: 'Certified quality', text: 'Zippers certified by SGS and OEKO-TEX.' },
];

const Zippers = () => {
  useReveal();

  return (
    <Base2 flush>
      <div className="aps-page ap-page rv-page">
        {/* ================= HERO ================= */}
        <HeroSlider
          label="Convince Zipper & Accessories Ltd."
          slides={['1.jpg', 'metal zippers.jpg', '2.jpg', 'drawcord.jpeg']}
          eyebrow="Convince Zipper & Accessories  ·  A Convince Group Company"
          sentence={['Zippers and trims,', 'made to hold fashion together.']}
          lead="Vislon, nylon and metal zippers, plus tapes, cords and garment accessories, certified by SGS and OEKO-TEX."
          actions={(
            <>
              <Link to="/cza/products" className="cg-btn cg-btn--light">
                View Products <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cza/contact" className="cg-btn cg-btn--ghost">Request a Quote</Link>
            </>
          )}
          tags={['Vislon', 'Nylon', 'Metal', 'Tapes & Cords']}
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
              <span className="cg-eyebrow">Welcome to Convince Zipper</span>
              <h2 className="cg-title">Every zipper and trim your garment needs, under one roof</h2>
              <p className="cg-lead">
                Since 2001, Convince Zipper &amp; Accessories has manufactured and exported quality zippers and
                garment trims for leading fashion brands around the world.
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
              <Link to="/cza/about" className="cg-btn cg-btn--dark">
                More About Us <i className="fas fa-arrow-right" />
              </Link>
            </div>
            <div className="hm-intro__media cg-reveal" style={{ '--cg-delay': '0.15s' }}>
              <img src={IMG('zipper.jpg')} alt="Zippers made by Convince Zipper & Accessories" />
              <div className="hm-intro__est">
                <span>Established</span>
                <strong>2001</strong>
              </div>
            </div>
          </div>
        </section>

        <ProductsSection />
        <CapacitySection />
        <BuyersMarqueeSection />

        <CtaSection />
      </div>
    </Base2>
  );
};

export default Zippers;
