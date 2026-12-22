// dsustainability.jsx - Convince Dyeing Industries Sustainability
// Convince Group er Sustainability page er design + dyeing-specific responsible practice.
import React from 'react';
import { Link } from 'react-router-dom';
import Base3 from './base3.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import SustainabilityContent from '../sustainability/SustainabilityContent.jsx';
import '../concern/home.css';

// Dyeing er jonno responsible practice (dyeing industry er mul bishoy gulo)
const PRACTICES = [
  { icon: 'fa-water', title: 'Advanced water treatment', text: 'Dyeing wastewater is treated in our water treatment plant before it is released, protecting local waterways.' },
  { icon: 'fa-leaf', title: 'Eco-friendly dyes', text: 'We work with eco-friendly dyes and auxiliaries to reduce the environmental impact of every batch.' },
  { icon: 'fa-bolt', title: 'Energy-efficient machinery', text: 'Modern German and Japanese dyeing machines use less energy, water and steam per kilogram dyed.' },
  { icon: 'fa-flask', title: 'Right-first-time colour', text: 'Precise lab shade matching cuts re-dyeing, saving water, chemicals and energy.' },
  { icon: 'fa-certificate', title: 'Certified standards', text: 'Working to ISO, OEKO-TEX and GOTS standards for quality and safer textiles.' },
  { icon: 'fa-vial', title: 'Chemical management', text: 'Controlled storage, dosing and testing of dyes and chemicals for safer processes.' },
];

const CTA = {
  title: 'Ready to colour your next collection responsibly?',
  text: "Let's discuss dyeing and finishing for your next order.",
  primary: { to: '/cdl/contact', label: 'Contact Us' },
  secondary: { to: '/cdl/products', label: 'Our Services' },
};

const DyeingPractices = () => (
  <section className="cg-section cg-section--alt" id="dyeing-practices">
    <div className="cg-wrap">
      <div className="cg-head cg-head--center cg-reveal">
        <span className="cg-eyebrow">Dyeing &amp; Finishing</span>
        <h2 className="cg-title">Responsible colour, batch after batch</h2>
        <p className="cg-lead">What responsible manufacturing means for a textile dyeing and finishing unit.</p>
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

const SustainabilityDyeing = () => {
  useReveal();

  return (
    <Base3 flush>
      <div className="aps-page ap-page">
        <HeroSlider
          label="Sustainability at Convince Dyeing"
          slides={['sus-water.jpg', 'Dyeing1.jpg', 'sus-etp.jpg', 'blended-yarn-dyeing.webp']}
          eyebrow="Sustainability  ·  Convince Dyeing Industries"
          sentence={['Responsible colour.', 'Cleaner water, safer dyes.']}
          lead="Advanced water treatment, eco-friendly dyes and energy-efficient machinery, as part of the group-wide environmental programme."
          actions={(
            <>
              <a href="#dyeing-practices" className="cg-btn cg-btn--light">
                Our Practices <i className="fas fa-arrow-down" />
              </a>
              <Link to="/sustainability" className="cg-btn cg-btn--ghost">Group Sustainability</Link>
            </>
          )}
          tags={['Water Treatment', 'Eco-friendly Dyes', 'Energy Efficiency', 'OEKO-TEX · GOTS']}
          size="full"
          interval={3000}
        />

        <SustainabilityContent
          intro="As a Convince Group company, Convince Dyeing Industries is at the centre of the group's water and wastewater programmes below."
          materialsLink={{ to: '/cdl/products', label: 'Explore Our Services' }}
          cta={CTA}
          afterIntro={<div className="aps-page"><DyeingPractices /></div>}
        />
      </div>
    </Base3>
  );
};

export default SustainabilityDyeing;
