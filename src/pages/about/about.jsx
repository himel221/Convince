import React from 'react';
import { Link } from 'react-router-dom';
import Base from '../base.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import './about.css'; // purono global class (companies / home page o use kore) - rakha holo
import '../corporate.css';
import './about-page.css';
import '../reveal.css';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

const VALUE_CHAIN = [
  { icon: 'fa-swatchbook', title: 'Yarn Dyeing', text: 'Precision-dyed acrylic yarn from our own dyehouse, lab and 40,000 lbs/day capacity.', company: 'Convince Dyeing Industries Ltd.', link: '/cdl' },
  { icon: 'fa-shirt', title: 'Knitwear Production', text: 'Fully automated Jacquard knitting turns that yarn into export-ready garments.', company: 'Convince Apparels Ltd.', link: '/cal' },
  { icon: 'fa-grip-lines-vertical', title: 'Trims & Accessories', text: 'Vislon, nylon and metal zippers, tapes and cords made in-house for every order.', company: 'Convince Zipper & Accessories Ltd.', link: '/cza' },
  { icon: 'fa-network-wired', title: 'Digital Operations', text: 'Our own ERP connects people, production and payroll across the group.', company: 'Convince Computer Ltd.', link: '/ccl' },
];

const VALUES = [
  { icon: 'fa-scale-balanced', title: 'Integrity', text: 'We uphold the highest standards of honesty and ethical behaviour in everything we do.' },
  { icon: 'fa-handshake-angle', title: 'Respect', text: 'We treat everyone with dignity and appreciate diverse perspectives.' },
  { icon: 'fa-circle-check', title: 'Keeping Promises', text: 'We deliver on our commitments and take responsibility for our actions.' },
  { icon: 'fa-users', title: 'Team Work', text: 'We collaborate to achieve shared goals and celebrate collective success.' },
  { icon: 'fa-seedling', title: 'Growth', text: 'We continuously learn, innovate and strive for personal and professional development.' },
];

const STRENGTHS = [
  { icon: 'fa-link', title: 'Vertical Integration', text: 'Dyeing, knitting, trims and software under one group means tighter control over quality, cost and lead time.' },
  { icon: 'fa-gears', title: 'Modern Machinery', text: 'Fully automated Jacquard knitting and modern dyeing lines built for consistent, large-volume output.' },
  { icon: 'fa-certificate', title: 'Certified Quality', text: 'Products tested and certified by internationally recognised bodies including SGS and OEKO-TEX.' },
  { icon: 'fa-earth-asia', title: 'Global Reach', text: 'Exporting to buyers across 25+ countries with reliable, on-time shipment performance.' },
  { icon: 'fa-leaf', title: 'Responsible Manufacturing', text: 'Compliance with social and environmental standards, and growing use of recycled and organic materials.' },
  { icon: 'fa-user-tie', title: 'Experienced Leadership', text: 'More than three decades of industry experience guiding every decision we make.' },
];

const LEADERS = [
  { name: 'Mr. Rafez Alam Chowdhury', role: 'Chairman & Managing Director', img: 'rafez.jpg' },
  { name: 'Mr. Farzhad Ahmed', role: 'Executive Director', img: 'farzad.jpg' },
  { name: 'Mr. Rashik Alam Chowdhury', role: 'Director', img: 'rashik.jpg' },
];

const About = () => {
  useReveal();

  const hero = (
    <HeroSlider
      label="About Convince Group"
      slides={['appreal.jpg', 'blended-yarn-dyeing.webp', 'metal zippers.jpg', 'ccl-hero-erp.jpg']}
      eyebrow="About Convince Group  ·  Est. 1988"
      sentence={['Built on integrity.', 'Trusted for quality since 1988.']}
      lead="From a single manufacturing unit to an integrated group of four companies, serving global brands in 25+ countries."
      actions={(
        <>
          <a href="#how-we-work" className="cg-btn cg-btn--light">
            How We Work <i className="fas fa-arrow-down" />
          </a>
          <Link to="/companies" className="cg-btn cg-btn--ghost">Explore Our Companies</Link>
        </>
      )}
      tags={['Founded 1988', 'Mirpur, Dhaka', '8000+ People', '25+ Export Countries']}
      size="full"
      interval={3000}
    />
  );

  return (
    <Base hero={hero} flush>
      <div className="cg-page ab-page rv-page">
        {/* ---------- Who we are ---------- */}
        <section className="cg-section">
          <div className="cg-wrap ab-intro">
            <div className="ab-intro__media cg-reveal">
              <div className="ab-intro__main">
                <img src={IMG('sweater.jpg')} alt="Knitwear produced by Convince Apparels" />
              </div>
              <div className="ab-intro__sub">
                <img src={IMG('Dyeing1.jpg')} alt="Yarn dyeing at Convince Dyeing" />
              </div>
              <div className="ab-intro__badge">
                <strong>35+</strong>
                <span>Years of<br />Excellence</span>
              </div>
            </div>

            <div className="ab-intro__text cg-reveal" style={{ '--cg-delay': '0.15s' }}>
              <span className="cg-eyebrow">Who We Are</span>
              <h2 className="cg-title">One group. Four specialist companies. A single standard of quality.</h2>
              <p className="cg-lead">
                Convince Group is a diversified industrial conglomerate in Bangladesh, focused on
                ready-made garments (RMG) manufacturing, garment accessories and packaging, yarn
                dyeing, and information and communications technology (ICT).
              </p>
              <p className="ab-intro__p">
                Since 1988 we have grown from a single manufacturing unit into an integrated group
                that controls every critical step of the supply chain, from coloured yarn to the
                finished, export-ready garment, supported by software we build ourselves.
              </p>

              <dl className="ab-facts">
                <div><dt>Founded</dt><dd>1988</dd></div>
                <div><dt>Headquarters</dt><dd>Mirpur, Dhaka</dd></div>
                <div><dt>Workforce</dt><dd>8000+ people</dd></div>
                <div><dt>Specialties</dt><dd>Sweaters, Zippers, Dyeing, Software</dd></div>
              </dl>
            </div>
          </div>
        </section>

        {/* ---------- Value chain (protita step tar company page e link kore) ---------- */}
        <section className="cg-section cg-section--alt" id="how-we-work">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">How We Work</span>
              <h2 className="cg-title">Four companies, one integrated value chain</h2>
              <p className="cg-lead">
                Each company owns one stage of the chain. Keeping every key process in-house gives
                our buyers faster lead times, consistent quality and complete traceability.
              </p>
            </div>
            <ol className="ab-chain">
              {VALUE_CHAIN.map((step, i) => (
                <li key={step.title} className="ab-chain__step cg-reveal" style={{ '--cg-delay': `${i * 0.12}s` }}>
                  <div className="ab-chain__icon">
                    <i className={`fas ${step.icon}`} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <Link to={step.link} className="ab-chain__link">
                    {step.company} <i className="fas fa-arrow-right" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Vision / Mission / Values ---------- */}
        <section className="cg-section cg-section--dark ab-vm">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">Our Purpose</span>
              <h2 className="cg-title">Vision, Mission &amp; Values</h2>
            </div>

            <div className="ab-vm__grid">
              <article className="ab-vm__card cg-reveal">
                <div className="ab-vm__label"><i className="fas fa-eye" /> Our Vision</div>
                <p>
                  To be a globally respected industrial conglomerate, delivering integrated
                  excellence across textiles and technology to drive sustainable growth and
                  innovation.
                </p>
              </article>
              <article className="ab-vm__card ab-vm__card--light cg-reveal" style={{ '--cg-delay': '0.12s' }}>
                <div className="ab-vm__label"><i className="fas fa-bullseye" /> Our Mission</div>
                <p>
                  To deliver uncompromising quality and innovative solutions across textiles and
                  technology by fostering vertical integration, operational excellence and enduring
                  partnerships that create value for our clients, communities and stakeholders.
                </p>
              </article>
            </div>

            <h3 className="ab-values__title cg-reveal">Our Core Values</h3>
            <div className="ab-values">
              {VALUES.map((v, i) => (
                <div key={v.title} className="ab-value cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
                  <i className={`fas ${v.icon}`} />
                  <h4>{v.title}</h4>
                  <p>{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Why partner with us ---------- */}
        <section className="cg-section">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">Why Convince</span>
              <h2 className="cg-title">Why global brands partner with us</h2>
            </div>
            <div className="ab-strengths">
              {STRENGTHS.map((s, i) => (
                <div key={s.title} className="ab-strength cg-reveal" style={{ '--cg-delay': `${(i % 3) * 0.1}s` }}>
                  <div className="ab-strength__icon"><i className={`fas ${s.icon}`} /></div>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Leadership ---------- */}
        <section className="cg-section cg-section--alt">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">Leadership</span>
              <h2 className="cg-title">The people behind Convince</h2>
            </div>
            <div className="ab-leaders">
              {LEADERS.map((l, i) => (
                <div key={l.name} className="ab-leader cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <div className="ab-leader__img">
                    <img src={IMG(l.img)} alt={l.name} loading="lazy" />
                  </div>
                  <h3>{l.name}</h3>
                  <span>{l.role}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="cg-section cg-section--tight">
          <div className="cg-wrap">
            <div className="cg-cta cg-reveal">
              <div>
                <h2>Let&apos;s build something lasting together</h2>
                <p>
                  Whether you are sourcing knitwear, trims, dyeing capacity or software, our team is
                  ready to help.
                </p>
              </div>
              <div className="cg-cta__actions">
                <Link to="/contact" className="cg-btn cg-btn--light">
                  Contact Us <i className="fas fa-arrow-right" />
                </Link>
                <Link to="/sustainability" className="cg-btn cg-btn--ghost">Our Sustainability</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Base>
  );
};

export default About;
