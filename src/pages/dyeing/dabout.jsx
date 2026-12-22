// dabout.jsx - Convince Dyeing Industries About Us (Convince Group er design)
import React from 'react';
import { Link } from 'react-router-dom';
import Base3 from './base3.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import '../concern/home.css';
import '../reveal.css';
import {
  AboutSection, PillarsSection, CapabilitiesSection, DirectorsSection, CtaSection,
} from './sections.jsx';

const AboutDyeing = () => {
  useReveal();

  return (
    <Base3 flush>
      <div className="aps-page ap-page rv-page">
        <HeroSlider
          label="About Convince Dyeing Industries"
          slides={['dyeing.jpg', 'blended-yarn-dyeing.webp', 'Dyeing1.jpg', 'cotton-fabric-dyeing.jpg']}
          eyebrow="About Us  ·  Convince Dyeing Industries"
          sentence={['Colour you can count on.', 'Trusted by brands worldwide.']}
          lead="A state-of-the-art dyeing and finishing facility, built on modern technology, laboratory precision and responsible processes."
          actions={(
            <>
              <Link to="/cdl/products" className="cg-btn cg-btn--light">
                View Services <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cdl/contact" className="cg-btn cg-btn--ghost">Contact Us</Link>
            </>
          )}
          tags={['20+ Years', 'Dhaka, Bangladesh', 'ISO · OEKO-TEX · GOTS', 'In-house Lab']}
          size="full"
          interval={3000}
        />

        <AboutSection />
        <PillarsSection />
        <CapabilitiesSection />
        <DirectorsSection />
        <CtaSection />
      </div>
    </Base3>
  );
};

export default AboutDyeing;
