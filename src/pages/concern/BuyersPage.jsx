// BuyersPage.jsx - Concern (Apparels / Zipper ...) er shared buyers page
// Data & text `config` prop theke ashe; `Base` = oi company r header/footer.
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../useReveal.js';
import './buyers.css';

const fallback = (text) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='120'%3E%3Crect width='200' height='120' fill='%23f2f2f2'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='16' fill='%235f5f5f' text-anchor='middle' dy='.3em'%3E${encodeURIComponent(text)}%3C/text%3E%3C/svg%3E`;

/*
 * config = {
 *   home, shortName, heroImage, frame, heroTitle: [plain, outlined], heroText,
 *   buyers, regions, stats, testimonials, benefits, whyImage, whyText,
 *   ctaText, quoteUrl, salesUrl
 * }
 */
// Home page e client click korle (sessionStorage) shei buyer highlight hoy
const readSelectedClient = () => {
  try {
    const raw = sessionStorage.getItem('selectedClient');
    if (!raw) return null;
    sessionStorage.removeItem('selectedClient');
    return JSON.parse(raw).name || null;
  } catch (e) {
    return null;
  }
};

const BuyersPage = ({ Base, config }) => {
  const { buyers: BUYERS, regions: REGIONS, stats: STATS, testimonials: TESTIMONIALS, benefits: BENEFITS } = config;
  const [activeTab, setActiveTab] = useState('all');
  const [selected] = useState(readSelectedClient);

  const filteredBuyers = activeTab === 'all' ? BUYERS : BUYERS.filter((b) => b.region === activeTab);
  useReveal([activeTab]);

  useEffect(() => {
    if (!selected) return undefined;
    const t = setTimeout(() => {
      document.getElementById(`abr-buyer-${selected.replace(/\W/g, '')}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
    return () => clearTimeout(t);
  }, [selected]);

  return (
    <Base flush>
      <div className="aps-page abr-page">
        {/* ================= HERO ================= */}
        <section className="aps-hero">
          <img className="aps-hero__bg" src={config.heroImage} alt="" aria-hidden="true" />
          <div className="aps-hero__shade" />
          <div className="aps-hero__frame">{config.frame}</div>
          <div className="aps-wrap aps-hero__inner">
            <ol className="aps-crumbs">
              <li><Link to={config.home}>{config.shortName}</Link></li>
              <li><i className="fas fa-chevron-right" /></li>
              <li>Buyers</li>
            </ol>
            <span className="aps-eyebrow">Our Buyers</span>
            <h1 className="aps-hero__title">{config.heroTitle[0]} <span>{config.heroTitle[1]}</span></h1>
            <p className="aps-hero__text">{config.heroText}</p>
            <div className="aps-hero__actions">
              <a href="#abr-partners" className="aps-btn aps-btn--light">
                Our Partners <i className="fas fa-arrow-down" />
              </a>
              <a href={config.quoteUrl} target="_blank" rel="noopener noreferrer" className="aps-btn aps-btn--ghost">
                Request a Quote
              </a>
            </div>
          </div>
        </section>

        {/* ================= STATS ================= */}
        <section className="abr-stats-band">
          <div className="aps-wrap">
            <div className="aps-stats abr-stats" style={{ '--aps-stat-cols': STATS.length }}>
              {STATS.map((s) => (
                <div key={s.label} className="aps-stat">
                  <i className={`fas ${s.icon}`} />
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PARTNERS ================= */}
        <section className="aps-section" id="abr-partners">
          <div className="aps-wrap">
            <div className="abr-head cg-reveal">
              <div>
                <span className="aps-eyebrow">Partnerships</span>
                <h2 className="aps-title">Our Valued Partners</h2>
              </div>
              <div className="abr-tabs" role="tablist" aria-label="Filter partners by region">
                {REGIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === r}
                    className={`abr-tab ${activeTab === r ? 'is-active' : ''}`}
                    onClick={() => setActiveTab(r)}
                  >
                    {r === 'all' ? 'All Partners' : r}
                    <span>{r === 'all' ? BUYERS.length : BUYERS.filter((b) => b.region === r).length}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="abr-grid">
              {filteredBuyers.map((b, i) => (
                <article
                  key={b.id}
                  id={`abr-buyer-${b.name.replace(/\W/g, '')}`}
                  className={`abr-buyer cg-reveal ${selected === b.name ? 'is-selected' : ''}`}
                  style={{ '--cg-delay': `${(i % 3) * 0.07}s` }}
                >
                  <div className="abr-buyer__logo">
                    <img src={b.logo} alt={b.name} loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallback(b.name); }} />
                    <span className="abr-buyer__region">{b.region}</span>
                  </div>
                  <div className="abr-buyer__body">
                    <div className="abr-buyer__title">
                      <h3>{b.name}</h3>
                      <span><i className="fas fa-location-dot" /> {b.country}</span>
                    </div>
                    <p>{b.description}</p>
                    <dl className="abr-buyer__meta">
                      <div>
                        <dt><i className="fas fa-handshake" /> Partner Since</dt>
                        <dd>{b.partnershipYear}</dd>
                      </div>
                      {b.products && (
                        <div>
                          <dt><i className="fas fa-shirt" /> Products</dt>
                          <dd>{b.products}</dd>
                        </div>
                      )}
                    </dl>
                    {config.buyerInquiry && (
                      <a
                        href={config.buyerInquiry(b.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="aps-btn aps-btn--outline abr-buyer__btn"
                      >
                        Request Quote <i className="fas fa-arrow-right" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}
        <section className="aps-section aps-section--alt">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Testimonials</span>
              <h2 className="aps-title">What Our Buyers Say</h2>
              <p className="aps-lead">Real experiences from our valued partners</p>
            </div>
            <div className="abr-testis">
              {TESTIMONIALS.map((t, i) => (
                <figure key={t.id} className="abr-testi cg-reveal" style={{ '--cg-delay': `${(i % 3) * 0.08}s` }}>
                  <div className="abr-testi__top">
                    <span className="abr-testi__stars" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }, (_, k) => (
                        <i key={k} className={k < t.rating ? 'fas fa-star' : 'far fa-star'} />
                      ))}
                    </span>
                    <i className="fas fa-quote-right abr-testi__quote" />
                  </div>
                  <blockquote>{t.text}</blockquote>
                  <figcaption>
                    <img
                      src={t.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=000&color=fff`}
                      alt={t.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=000&color=fff`;
                      }}
                    />
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.designation}, {t.company}</span>
                    </div>
                    <time dateTime={t.date}>
                      {new Date(t.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </time>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WHY PARTNER ================= */}
        <section className="aps-section">
          <div className="aps-wrap abr-why">
            <div className="abr-why__intro cg-reveal">
              <span className="aps-eyebrow">Why Choose Us</span>
              <h2 className="aps-title">Why Partner With Us?</h2>
              <p className="aps-lead">{config.whyText}</p>
              <div className="abr-why__img">
                <img src={config.whyImage} alt={config.shortName} loading="lazy" />
              </div>
            </div>
            <div className="abr-benefits">
              {BENEFITS.map((b, i) => (
                <article key={b.title} className="abr-benefit cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
                  <span className="abr-benefit__icon"><i className={`fas ${b.icon}`} /></span>
                  <div>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="aps-cta">
          <div className="aps-wrap">
            <div className="aps-cta__inner cg-reveal">
              <div>
                <span className="aps-eyebrow">Partnership</span>
                <h2>{config.ctaTitle || 'Become Our Partner'}</h2>
                <p>{config.ctaText}</p>
              </div>
              <div className="aps-cta__actions">
                <a href={config.quoteUrl} target="_blank" rel="noopener noreferrer" className="aps-btn aps-btn--light">
                  Request a Quote <i className="fas fa-arrow-right" />
                </a>
                <a href={config.salesUrl} target="_blank" rel="noopener noreferrer" className="aps-btn aps-btn--ghost">
                  Contact Sales
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Base>
  );
};

export default BuyersPage;
