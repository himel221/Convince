// zabout.jsx - Convince Zipper & Accessories About Us (Convince Group er design)
import React from 'react';
import { Link } from 'react-router-dom';
import Base2 from './base2.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import '../concern/home.css';
import '../reveal.css';
import {
  AboutSection, PillarsSection, CapabilitiesSection, DirectorsSection, CtaSection,
} from './sections.jsx';

const AboutZipper = () => {
  useReveal();

  return (
    <Base2 flush>
      <div className="aps-page ap-page rv-page">
        <HeroSlider
          label="About Convince Zipper & Accessories"
          slides={['zipper.jpg', 'metal zippers.jpg', '1.jpg', 'drawcord.jpeg']}
          eyebrow="About Us  ·  Convince Zipper & Accessories"
          sentence={['Quality zippers since 2001.', 'Trusted by brands worldwide.']}
          lead="From our own fully equipped building in Dhaka, we make zippers and trims to each buyer's exact requirements."
          actions={(
            <>
              <Link to="/cza/products" className="cg-btn cg-btn--light">
                View Products <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cza/contact" className="cg-btn cg-btn--ghost">Contact Us</Link>
            </>
          )}
          tags={['Established 2001', 'Dhaka, Bangladesh', 'SGS & OEKO-TEX', 'Export Oriented']}
          size="full"
          interval={3000}
        />

        <AboutSection />
        <PillarsSection />
        <CapabilitiesSection />
        <DirectorsSection />
        <CtaSection />
      </div>
    </Base2>
  );
};

export default AboutZipper;
