// asustainability.jsx - Convince Apparels Sustainability (Convince Group er Sustainability page er design)
import React from 'react';
import { Link } from 'react-router-dom';
import Base from './base1.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import SustainabilityContent from '../sustainability/SustainabilityContent.jsx';
import '../concern/home.css';
import { EthicsSection } from './sections.jsx';

const CTA = {
  title: 'Ready to source responsibly?',
  text: "Let's discuss your next responsible knitwear collection.",
  primary: { to: '/cal/contact', label: 'Contact Us' },
  secondary: { to: '/cal/products', label: 'Our Products' },
};

const SustainabilityApparels = () => {
  useReveal();

  return (
    <Base flush>
      <div className="aps-page ap-page">
        <HeroSlider
          label="Sustainability at Convince Apparels"
          slides={['sus-hero.jpg', 'appreal.jpg', 'sus-solar.jpg', 'sweater2.jpg']}
          eyebrow="Sustainability  ·  Convince Apparels"
          sentence={['Responsible knitwear.', 'Certified, ethical and safe.']}
          lead="Lower emissions, careful water use, less waste and certified organic and recycled materials for every collection."
          actions={(
            <>
              <a href="#emissions" className="cg-btn cg-btn--light">
                Our Initiatives <i className="fas fa-arrow-down" />
              </a>
              <Link to="/sustainability" className="cg-btn cg-btn--ghost">Group Sustainability</Link>
            </>
          )}
          tags={['CO₂ Reduction', 'Water Recycling', 'Waste Reuse', 'Certified Materials']}
          size="full"
          interval={3000}
        />

        <SustainabilityContent
          intro="As a Convince Group company, Convince Apparels is part of the group-wide environmental programmes below."
          materialsLink={{ to: '/cal/products', label: 'Explore Our Products' }}
          cta={CTA}
          beforeCta={<div className="aps-page"><EthicsSection /></div>}
        />
      </div>
    </Base>
  );
};

export default SustainabilityApparels;
