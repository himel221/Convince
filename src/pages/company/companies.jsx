import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Base from '../base.jsx';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import { IMG } from '../products/productsData.js';
import { COMPANIES } from './companiesData.js';
import './companies.css'; // purono global class - rakha holo
import '../corporate.css';
import './companies-page.css';
import '../reveal.css';

/*
 * Photo collage: protita company r 4 ta chobi ekta-r upor ekta elomelo vabe pore
 * (table e chhoriye rakha photo print er moto). Panel screen e ashle ekta ekta kore
 * upor theke ghure eshe bose; hover korle chobi soja hoye upore uthe ashe.
 */
const Collage = ({ c, eager }) => (
  <div className="co-collage">
    {c.gallery.map((src, k) => (
      <figure key={src} className={`co-collage__card co-collage__card--${k + 1}`}>
        <img src={IMG(src)} alt={`${c.short} ${k + 1}`} loading={eager ? 'eager' : 'lazy'} />
      </figure>
    ))}
  </div>
);

/* Boro screen (desktop, jothesto uchu) hole swap layout; phone / chhoto screen e purono stacked layout */
const SWAP_QUERY = '(min-width: 1025px) and (min-height: 500px)';
const useSwapMode = () => {
  // Windows "Animation effects" off thakleo stack layout thakbe (user er chahida)
  const get = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia(SWAP_QUERY).matches;
  const [on, setOn] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(SWAP_QUERY);
    const update = () => setOn(get());
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return on;
};

/*
 * Scroll korle company gulo "stack" hoy: protita company puro screen jure atke thake (sticky),
 * porer company niche theke upore uthe ager ta dheke dey. Dheke jawa panel ta ektu chhoto
 * ar andhokar hoy (gobhirota bojhay). Layout por por bodlay:
 *   01: lekha bam / chobi dan, 02: chobi bam / lekha dan, 03: abar 01 er moto ...
 */
const CompanyStack = ({ companies }) => {
  const panels = useRef([]);
  const n = companies.length;

  useEffect(() => {
    let raf = null;
    const update = () => {
      raf = null;
      const vh = window.innerHeight;
      const list = panels.current;
      list.forEach((el, i) => {
        if (!el) return;
        const top = el.getBoundingClientRect().top;
        // Panel ta screen e ashlo kina (lekha / chobi animation er jonno)
        el.classList.toggle('is-in', top < vh * 0.85);
        // Porer panel koto tuku dheke felche (0 - 1)
        const next = list[i + 1];
        let cover = 0;
        if (next) {
          const nTop = next.getBoundingClientRect().top;
          const pinned = parseFloat(getComputedStyle(el).top) || 0; // sticky top (header er niche)
          cover = Math.min(Math.max((vh - nTop) / (vh - pinned), 0), 1);
        }
        el.style.setProperty('--cover', cover.toFixed(3));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  return (
    <div className="co-stack">
      {companies.map((c, i) => (
        <React.Fragment key={c.id}>
        <article
          id={c.id}
          ref={(el) => { panels.current[i] = el; }}
          className={`co-stack__panel ${i % 2 ? 'co-stack__panel--flip' : ''}`}
          style={{ zIndex: i + 1 }}
        >
          <div className="co-stack__text">
            <span className="co-profile__tag"><i className={`fas ${c.icon}`} /> {c.focus}</span>
            <h3>{c.name}</h3>
            <p className="co-profile__headline">{c.headline}</p>
            <p className="co-profile__desc">{c.summary}</p>
            <dl className="co-metrics">
              {c.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="co-keys">
              {c.specialties.map((sp) => <li key={sp}>{sp}</li>)}
            </ul>
            <div className="co-profile__actions">
              <Link to={c.link} className="cg-btn cg-btn--dark">
                Visit Company <i className="fas fa-arrow-right" />
              </Link>
              <Link to={c.contact} className="cg-btn cg-btn--outline">Contact</Link>
            </div>
          </div>

          <div className="co-stack__media">
            <Collage c={c} eager={!i} />
          </div>
        </article>
        {/* Thamar jayga: panel ta puro dekha jay (button soho), tarpor porer company uthe ashe */}
        {i < n - 1 && <div className="co-stack__dwell" aria-hidden="true" />}
        </React.Fragment>
      ))}
    </div>
  );
};

const Companies = () => {
  const swapMode = useSwapMode();
  useReveal([swapMode]); // layout bodlale notun element gulo o observe

  const hero = (
    <HeroSlider
      label="Our companies"
      slides={['blended-yarn-dyeing.webp', 'pullovers.jpg', '1.jpg', 'ccl-hero-code.jpg']}
      eyebrow="Our Companies  ·  Convince Group"
      sentence={['Four specialist companies.', 'One integrated value chain.']}
      lead="From coloured yarn and garment trims to finished knitwear and the software that runs it all."
      actions={(
        <>
          <a href="#company-profiles" className="cg-btn cg-btn--light">
            Explore Companies <i className="fas fa-arrow-down" />
          </a>
          <Link to="/contact" className="cg-btn cg-btn--ghost">Contact Our Team</Link>
        </>
      )}
      tags={['Apparels', 'Zipper & Accessories', 'Yarn Dyeing', 'Software']}
      size="full"
      interval={3000}
    />
  );

  return (
    <Base hero={hero} flush>
      <div className="cg-page co-page rv-page">
        {/* ---------- Company profiles ---------- */}
        <section className="cg-section co-profiles" id="company-profiles">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">Company Profiles</span>
              <h2 className="cg-title">Strategic business units</h2>
              <p className="cg-lead">Integrated operations delivering excellence across the value chain.</p>
            </div>
          </div>

          {swapMode ? (
            /* Boro screen: scroll korle company gulo ekta-r upor ekta stack hoy (CompanyStack) */
            <CompanyStack companies={COMPANIES} />
          ) : (
            <div className="cg-wrap">
              {COMPANIES.map((c, i) => {
                return (
                  <article key={c.id} id={c.id} className={`co-profile ${i % 2 ? 'co-profile--flip' : ''}`}>
                    {/* data-rv: useReveal screen e ashle is-visible dey -> collage animation */}
                    <div className="co-profile__media" data-rv="">
                      <Collage c={c} />
                    </div>

                    <div className="co-profile__body cg-reveal" style={{ '--cg-delay': '0.12s' }}>
                      <span className="co-profile__tag"><i className={`fas ${c.icon}`} /> {c.focus}</span>
                      <h3>{c.name}</h3>
                      <p className="co-profile__headline">{c.headline}</p>
                      <p className="co-profile__desc">{c.summary}</p>

                      <dl className="co-metrics">
                        {c.metrics.map((m) => (
                          <div key={m.label}>
                            <dt>{m.label}</dt>
                            <dd>{m.value}</dd>
                          </div>
                        ))}
                      </dl>

                      <ul className="co-keys">
                        {c.specialties.map((s) => <li key={s}>{s}</li>)}
                      </ul>

                      <div className="co-profile__actions">
                        <Link to={c.link} className="cg-btn cg-btn--dark">
                          Visit Company <i className="fas fa-arrow-right" />
                        </Link>
                        <Link to={c.contact} className="cg-btn cg-btn--outline">Contact</Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* ---------- CTA ---------- */}
        <section className="cg-section cg-section--tight">
          <div className="cg-wrap">
            <div className="cg-cta cg-reveal">
              <div>
                <h2>Partner with Convince Group</h2>
                <p>Use our integrated capabilities for your next season, order or software project.</p>
              </div>
              <div className="cg-cta__actions">
                <Link to="/contact" className="cg-btn cg-btn--light">
                  Contact Our Team <i className="fas fa-arrow-right" />
                </Link>
                <Link to="/products" className="cg-btn cg-btn--ghost">View Products</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Base>
  );
};

export default Companies;
