// zsustainability.jsx - Convince Zipper & Accessories Sustainability
// Convince Group er Sustainability page er design + zipper-specific responsible practice.
import React from 'react';
import { Link } from 'react-router-dom';
import Base2 from './base2.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import SustainabilityContent from '../sustainability/SustainabilityContent.jsx';
import '../concern/home.css';

// Zipper & trims er jonno responsible practice (zipper industry er mul bishoy gulo)
const PRACTICES = [
  { icon: 'fa-certificate', title: 'OEKO-TEX & SGS tested', text: 'Our zippers are certified by leading testing institutions such as SGS and OEKO-TEX, so they are tested for harmful substances.' },
  { icon: 'fa-recycle', title: 'Recycled-content options', text: 'Recycled polyester tapes, cords and threads can be supplied under our certified recycled material programmes.' },
  { icon: 'fa-check-double', title: 'Safer metal finishes', text: 'Nickel-free and lead-safe metal zipper options to meet international product-safety requirements.' },
  { icon: 'fa-industry', title: 'Metal scrap recovery', text: 'Zinc and copper off-cuts from metal zipper production are collected for reuse and recycling.' },
  { icon: 'fa-droplet', title: 'Responsible dyeing & finishing', text: 'Tape dyeing and metal finishing are managed with controlled chemicals and treated wastewater.' },
  { icon: 'fa-box-open', title: 'Lighter packaging', text: 'Poly bags and packaging are right-sized and can be supplied in recyclable materials.' },
];

const CTA = {
  title: 'Ready to source responsible trims?',
  text: "Let's discuss zippers and accessories for your next collection.",
  primary: { to: '/cza/contact', label: 'Contact Us' },
  secondary: { to: '/cza/products', label: 'Our Products' },
};

const ZipperPractices = () => (
  <section className="cg-section cg-section--alt" id="zipper-practices">
    <div className="cg-wrap">
      <div className="cg-head cg-head--center cg-reveal">
        <span className="cg-eyebrow">Zippers &amp; Trims</span>
        <h2 className="cg-title">Responsible zippers, tapes and trims</h2>
        <p className="cg-lead">What responsible manufacturing means for a zipper and accessories maker.</p>
      </div>
      <div className="ap-4r ap-4r--3">
        {PRACTICES.map((p, i) => (
          <article key={p.title} className="ap-4r__card cg-reveal" style={{ '--cg-delay': `${(i % 3) * 0.08}s` }}>
            <span className="ap-4r__icon"><i className={`fas ${p.icon}`} /></span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const SustainabilityZipper = () => {
  useReveal();

  return (
    <Base2 flush>
      <div className="aps-page ap-page">
        <HeroSlider
          label="Sustainability at Convince Zipper"
          slides={['sus-hero.jpg', 'metal zippers.jpg', 'sus-water.jpg', '1.jpg']}
          eyebrow="Sustainability  ·  Convince Zipper & Accessories"
          sentence={['Responsible trims.', 'Tested, certified and safe.']}
          lead="OEKO-TEX and SGS tested zippers, recycled-content options and the group-wide environmental programme."
          actions={(
            <>
              <a href="#zipper-practices" className="cg-btn cg-btn--light">
                Our Practices <i className="fas fa-arrow-down" />
              </a>
              <Link to="/sustainability" className="cg-btn cg-btn--ghost">Group Sustainability</Link>
            </>
          )}
          tags={['OEKO-TEX', 'SGS Tested', 'Recycled Options', 'Metal Recovery']}
          size="full"
          interval={3000}
        />

        <SustainabilityContent
          intro="As a Convince Group company, Convince Zipper & Accessories is part of the group-wide environmental programmes below."
          materialsLink={{ to: '/cza/products', label: 'Explore Our Products' }}
          cta={CTA}
          afterIntro={<div className="aps-page"><ZipperPractices /></div>}
        />
      </div>
    </Base2>
  );
};

export default SustainabilityZipper;
