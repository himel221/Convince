import React from 'react';
import { Link } from 'react-router-dom';
import Base from '../base.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import '../corporate.css';
import './sustainability.css';
import '../reveal.css';
import SustainabilityContent from './SustainabilityContent.jsx';

const Sustainability = () => {
  useReveal();

  const hero = (
    <HeroSlider
      label="Sustainability"
      slides={['sus-hero.jpg', 'sus-solar.jpg', 'sus-water.jpg', 'sus-etp.jpg']}
      eyebrow="Sustainability  ·  Convince Group"
      sentence={['Responsible by design.', 'From yarn to finished garment.']}
      lead="Lower emissions, careful water use, less waste and cleaner wastewater across every company in the group."
      actions={(
        <>
          <a href="#emissions" className="cg-btn cg-btn--light">
            Our Initiatives <i className="fas fa-arrow-down" />
          </a>
          <Link to="/contact" className="cg-btn cg-btn--ghost">Contact Us</Link>
        </>
      )}
      tags={['CO₂ Reduction', 'Water Recycling', 'Waste Reuse', 'Wastewater Treatment']}
      size="full"
      interval={3000}
    />
  );

  return (
    <Base hero={hero} flush>
      <SustainabilityContent />
    </Base>
  );
};

export default Sustainability;
