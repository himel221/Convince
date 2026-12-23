import React, { useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import Base from '../base.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import CountUp from '../../CountUp.jsx';
import CompanyRail from './CompanyRail.jsx';
import './home.css'; // purono global class (onno page o use kore) - rakha holo
import '../corporate.css';
import './home-page.css';
import '../reveal.css';
import ChairmanMessage from '../about/ChairmanMessage.jsx';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + encodeURI(name);

const STATS = [
  { value: 35, suffix: '+', label: 'Years of excellence', sub: 'Export manufacturing' },
  { value: 4, suffix: '', label: 'Strategic units', sub: 'Apparels · Zippers · Dyeing · ICT' },
  { value: 25, suffix: '+', label: 'Export countries', sub: 'Global fashion brands' },
  { value: 8000, suffix: '+', label: 'Skilled employees', sub: 'Across all units' },
];

const HIGHLIGHTS = [
  { icon: 'fa-link', title: 'Vertically integrated', text: 'From dyed yarn to finished garment, under one group.' },
  { icon: 'fa-certificate', title: 'Certified quality', text: 'Internationally recognised compliance and testing.' },
  { icon: 'fa-earth-asia', title: 'Global partners', text: 'Trusted by fashion brands in 25+ countries.' },
];

const SUS_PILLARS = [
  { icon: 'fa-solar-panel', title: 'Energy', text: 'Efficient machinery, lower emissions' },
  { icon: 'fa-droplet', title: 'Water', text: 'Reduced use, treated discharge' },
  { icon: 'fa-recycle', title: 'Materials', text: 'Recycled and certified fibres' },
];

const NEWS = [
  { title: 'BAYLA Ceremony', tag: 'Recognition', image: 'growth.jpg' },
  { title: 'Interview on News24', tag: 'Media', image: 'news24.jpg' },
  { title: 'BGAPMEA Meeting', tag: 'Industry', image: 'meeting.jpg' },
  { title: 'Garmentech 2020', tag: 'Exhibition', image: 'tech.jpg' },
];

const Home = () => {
  useReveal();
  // Home page e Inter font (body class: header, hero o modal shoho)
  useLayoutEffect(() => {
    document.body.classList.add('hm-font');
    return () => document.body.classList.remove('hm-font');
  }, []);

  const hero = (
    <HeroSlider
      label="Convince Group"
      slides={['pullovers.jpg', '1.jpg', 'disperse-dyeing.webp', 'ccl-hero-code.jpg']}
      eyebrow="Convince Group  ·  Dhaka, Bangladesh"
      sentence={['Knitwear, trims, dyeing and software.', 'One trusted group.']}
      lead="Four specialist companies delivering quality to global brands."
      actions={(
        <>
          <Link to="/companies" className="cg-btn cg-btn--light">
            Explore Our Companies <i className="fas fa-arrow-right" />
          </Link>
          <Link to="/contact" className="cg-btn cg-btn--ghost">Partner With Us</Link>
        </>
      )}
      tags={['Apparels', 'Zippers & Accessories', 'Yarn Dyeing', 'Software']}
      size="full"
      interval={3000}
      wave="#f4f4f4"
    />
  );

  return (
    <Base hero={hero} flush>
      <div className="cg-page hm-page rv-page">
        {/* ---------- At a glance (hero er thik niche) ---------- */}
        <section className="hm-glance" aria-label="At a glance">
          <div className="cg-wrap hm-glance__grid">
            {STATS.map((s, i) => (
              <div key={s.label} className="hm-glance__stat cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
                <div className="hm-glance__num"><CountUp value={s.value} suffix={s.suffix} /></div>
                <div>
                  <div className="hm-glance__label">{s.label}</div>
                  <div className="hm-glance__sub">{s.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Welcome / short intro ---------- */}
        <section className="cg-section">
          <div className="cg-wrap hm-intro">
            <div className="hm-intro__text cg-reveal">
              <span className="cg-eyebrow">Welcome to Convince Group</span>
              <h2 className="cg-title">Building excellence across four industries</h2>
              <p className="cg-lead">
                Garments, trims, yarn dyeing and ICT, held to one standard of quality.
              </p>
              <ul className="hm-highlights">
                {HIGHLIGHTS.map((h) => (
                  <li key={h.title}>
                    <i className={`fas ${h.icon}`} />
                    <strong>{h.title}</strong>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="cg-btn cg-btn--dark">
                More About Us <i className="fas fa-arrow-right" />
              </Link>
            </div>
            <div className="hm-intro__media cg-reveal" style={{ '--cg-delay': '0.15s' }}>
              <img src={IMG('germents.jpg')} alt="Garment production at Convince Group" />
              <div className="hm-intro__est">
                <span>Established</span>
                <strong>1988</strong>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Under Our Umbrella: 4 company horizontal scroll ---------- */}
        <CompanyRail />

        {/* ---------- Chairman message ---------- */}
        <section className="cg-section">
          <div className="cg-wrap">
            <ChairmanMessage />
          </div>
        </section>

        {/* ---------- Our Impact (sustainability, short) -> /sustainability ---------- */}
        <section className="cg-section cg-section--alt">
          <div className="cg-wrap hm-sus">
            <div className="hm-sus__media cg-reveal">
              <img src={IMG('sus-hero.jpg')} alt="Responsible manufacturing at Convince Group" loading="lazy" />
              <div className="hm-sus__badge">
                <i className="fas fa-leaf" />
                <span>Certified<br />materials</span>
              </div>
            </div>
            <div className="hm-sus__text cg-reveal" style={{ '--cg-delay': '0.12s' }}>
              <span className="cg-eyebrow">Our Impact</span>
              <h2 className="cg-title">Responsible by design</h2>
              <p className="cg-lead">
                Cleaner processes, safer workplaces and certified materials, across all four companies.
              </p>
              <div className="hm-sus__pillars">
                {SUS_PILLARS.map((p) => (
                  <div key={p.title}>
                    <i className={`fas ${p.icon}`} />
                    <strong>{p.title}</strong>
                    <span>{p.text}</span>
                  </div>
                ))}
              </div>
              <Link to="/sustainability" className="cg-btn cg-btn--dark">
                Explore Our Impact <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- News & events (footer er thik upore) ---------- */}
        <section className="cg-section cg-section--alt hm-news-section">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">News &amp; Events</span>
              <h2 className="cg-title">Latest from Convince Group</h2>
            </div>
            <div className="hm-news">
              {NEWS.map((n, i) => (
                <article key={n.title} className={`hm-news__card cg-reveal ${i === 0 ? 'hm-news__card--lead' : ''}`} style={{ '--cg-delay': `${i * 0.08}s` }}>
                  <img src={IMG(n.image)} alt={n.title} loading="lazy" />
                  <div className="hm-news__shade" />
                  <div className="hm-news__body">
                    <span>{n.tag}</span>
                    <h3>{n.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="cg-section cg-section--tight">
          <div className="cg-wrap">
            <div className="cg-cta cg-reveal">
              <div>
                <h2>Looking for a reliable manufacturing partner?</h2>
                <p>Talk to our team about knitwear, zippers and trims, dyeing capacity or business software.</p>
              </div>
              <div className="cg-cta__actions">
                <Link to="/contact" className="cg-btn cg-btn--light">
                  Get in Touch <i className="fas fa-arrow-right" />
                </Link>
                <Link to="/about" className="cg-btn cg-btn--ghost">About Us</Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </Base>
  );
};

export default Home;
