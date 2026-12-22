// aabout.jsx - Convince Apparels About Us (Convince Group er design)
import React from 'react';
import { Link } from 'react-router-dom';
import Base from './base1.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import '../concern/home.css';
import '../reveal.css';
import { AboutSection, PillarsSection, TeamSection, DirectorsSection, CtaSection } from './sections.jsx';

const AboutApparels = () => {
  useReveal();

  return (
    <Base flush>
      <div className="aps-page ap-page rv-page">
        <HeroSlider
          label="About Convince Apparels"
          slides={['sweater.jpg', 'appreal.jpg', 'sweater1.jpg', 'pullovers.jpg']}
          eyebrow="About Us  ·  Convince Apparels"
          sentence={['Craftsmanship meets technology.', 'Trusted by brands worldwide.']}
          lead="A trusted manufacturing partner for leading fashion brands, combining traditional craftsmanship with cutting-edge production."
          actions={(
            <>
              <Link to="/cal/products" className="cg-btn cg-btn--light">
                View Products <i className="fas fa-arrow-right" />
              </Link>
              <Link to="/cal/contact" className="cg-btn cg-btn--ghost">Contact Us</Link>
            </>
          )}
          tags={['Integrity', 'Professionalism', 'Accountability', 'Trust']}
          size="full"
          interval={3000}
        />

        <AboutSection cta={{ to: '/cal/products', label: 'View Our Products' }} />
        <PillarsSection />
        <TeamSection />
        <DirectorsSection />
        <CtaSection />
      </div>
    </Base>
  );
};

export default AboutApparels;
