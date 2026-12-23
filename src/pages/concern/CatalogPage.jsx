// CatalogPage.jsx - Concern (Apparels / Zipper ...) er shared product catalogue page
// Data & text `config` prop theke ashe; `Base` = oi company r header/footer.
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../useReveal.js';
import HeroSlider from '../../HeroSlider.jsx';
import '../reveal.css';
import './catalog.css';

const COMPANY_EMAIL = 'info@convincebd.com';

const gmail = (subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${COMPANY_EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const fallback = (text) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='350' height='280'%3E%3Crect width='350' height='280' fill='%23f2f2f2'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='16' fill='%235f5f5f' text-anchor='middle' dy='.3em'%3E${encodeURIComponent(text)}%3C/text%3E%3C/svg%3E`;

const DEFAULT_QUOTE_DETAILS = [
  'Price per unit',
  'Minimum Order Quantity (MOQ)',
  'Available colors/sizes',
  'Delivery timeline',
  'Shipping terms',
];

const quoteUrl = (p, details = DEFAULT_QUOTE_DETAILS) =>
  gmail(
    `Quote Request: ${p.name} (${p.code})`,
    `Dear Convince Group Team,

I would like to request a quote for the following product:

Product Name: ${p.name}
Product Code: ${p.code}
Category: ${p.categoryName}

Please provide me with the following details:
${details.map((d) => `- ${d}`).join('\n')}

Looking forward to your response.

Best regards,
[Your Name]
[Your Company Name]
[Your Contact Number]`
  );

// Home page e product click korle (sessionStorage) shei category open hoy
const readInitialCategory = (matchCategory) => {
  try {
    const raw = sessionStorage.getItem('selectedProduct');
    if (!raw) return 'all';
    sessionStorage.removeItem('selectedProduct');
    return matchCategory((JSON.parse(raw).name || '').toUpperCase()) || 'all';
  } catch (e) {
    return 'all';
  }
};

/*
 * config = {
 *   home, shortName, heroSlides, heroSentence,
 *   categories: [{ id, name, description, icon, products: [...] }],
 *   matchCategory(nameUpper) -> category id | null,
 *   capabilities: [{ icon, title, text, features }],
 *   stats?: [{ icon, value, label }], statsTitle?,
 *   inquiry: { subject, body }, ctaTitle, ctaText, contactPath
 * }
 */
const CatalogPage = ({ Base, config }) => {
  const { categories } = config;
  const allProducts = useMemo(
    () =>
      categories.flatMap((c) =>
        c.products.map((p) => ({ ...p, categoryId: c.id, categoryName: c.name, categoryIcon: c.icon }))
      ),
    [categories]
  );

  const [activeCategory, setActiveCategory] = useState(() => readInitialCategory(config.matchCategory));
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return allProducts.filter(
      (p) =>
        (activeCategory === 'all' || p.categoryId === activeCategory) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q))
    );
  }, [activeCategory, searchTerm, allProducts]);

  useReveal([filteredProducts]);

  const inquiryUrl = gmail(config.inquiry.subject, config.inquiry.body);

  const clearFilters = () => {
    setActiveCategory('all');
    setSearchTerm('');
  };

  const activeLabel =
    activeCategory === 'all' ? 'All Products' : categories.find((c) => c.id === activeCategory).name;

  return (
    <Base flush>
      <div className={`aps-page apr-page ${config.hero ? 'rv-page' : ''}`}>
        {/* ================= HERO ================= */}
        <HeroSlider
          label={`${config.shortName} products`}
          slides={config.heroSlides}
          sentence={config.heroSentence}
          // config.hero thakle Convince Group er hero design (eyebrow, 2 line, lead, button, tags)
          {...(config.hero ? { size: 'full', interval: 3000, ...config.hero } : {})}
          overlap
        />

        {/* ================= CATEGORY OVERVIEW ================= */}
        <section className="apr-cats">
          <div className="aps-wrap apr-cats__grid" style={{ '--apr-cat-cols': categories.length }}>
            {categories.map((c, i) => (
              <button
                key={c.id}
                type="button"
                className={`apr-cat cg-reveal ${activeCategory === c.id ? 'is-active' : ''}`}
                style={{ '--cg-delay': `${i * 0.08}s` }}
                onClick={() => {
                  setActiveCategory(c.id);
                  document.getElementById('apr-catalogue')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="apr-cat__icon"><i className={`fas ${c.icon}`} /></span>
                <span className="apr-cat__body">
                  <strong>{c.name}</strong>
                  <small>{c.description}</small>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ================= CATALOGUE ================= */}
        <section className="aps-section apr-catalogue" id="apr-catalogue">
          <div className="aps-wrap">
            <div className="apr-toolbar">
              <div className="apr-search">
                <i className="fas fa-magnifying-glass" />
                <input
                  type="search"
                  placeholder="Search products by name, code, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Search products"
                />
                {searchTerm && (
                  <button type="button" onClick={() => setSearchTerm('')} aria-label="Clear search">
                    <i className="fas fa-xmark" />
                  </button>
                )}
              </div>
              <div className="apr-pills" role="tablist" aria-label="Product categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'all'}
                  className={`apr-pill ${activeCategory === 'all' ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory('all')}
                >
                  All Products <span>{allProducts.length}</span>
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === c.id}
                    className={`apr-pill ${activeCategory === c.id ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(c.id)}
                  >
                    <i className={`fas ${c.icon}`} /> {c.name} <span>{c.products.length}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="apr-result">
              <span>
                Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'product' : 'products'} in{' '}
                <strong>{activeLabel}</strong>
              </span>
              {(activeCategory !== 'all' || searchTerm) && (
                <button type="button" onClick={clearFilters}>
                  <i className="fas fa-rotate-left" /> Reset filters
                </button>
              )}
            </div>

            {filteredProducts.length > 0 ? (
              <div className={`apr-grid ${config.compactCards ? 'apr-grid--compact' : ''}`}>
                {filteredProducts.map((p, i) => (config.compactCards ? (
                  // Shudhu chobi; hover (ba tap/focus) korle upore details ashe
                  <article
                    key={p.id}
                    className="apr-tile cg-reveal"
                    style={{ '--cg-delay': `${(i % 4) * 0.06}s` }}
                    tabIndex={0}
                    aria-label={`${p.name}, ${p.code}`}
                  >
                    <img src={p.image} alt={p.name} loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallback(p.name); }} />
                    <div className="apr-tile__info">
                      <span className="apr-tile__code">{p.code}</span>
                      <h3>{p.name}</h3>
                      <p>{p.description}</p>
                      <dl>
                        {p.specifications.map((spec) => {
                          const [k, ...v] = spec.split(':');
                          return (
                            <div key={spec}>
                              <dt>{v.length ? k : 'Detail'}</dt>
                              <dd>{v.length ? v.join(':').trim() : spec}</dd>
                            </div>
                          );
                        })}
                      </dl>
                    </div>
                  </article>
                ) : (
                  <article key={p.id} className="apr-card cg-reveal" style={{ '--cg-delay': `${(i % 3) * 0.07}s` }}>
                    <div className="apr-card__img">
                      <img src={p.image} alt={p.name} loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallback(p.name); }} />
                      <span className="apr-card__code">{p.code}</span>
                      <span className="apr-card__cat"><i className={`fas ${p.categoryIcon}`} /> {p.categoryName}</span>
                    </div>
                    <div className="apr-card__body">
                      <h3>{p.name}</h3>
                      <p>{p.description}</p>
                      <div className="apr-card__specs">
                        <span className="apr-card__specs-title">Specifications</span>
                        <dl>
                          {p.specifications.map((spec) => {
                            const [k, ...v] = spec.split(':');
                            return (
                              <div key={spec}>
                                <dt>{v.length ? k : 'Detail'}</dt>
                                <dd>{v.length ? v.join(':').trim() : spec}</dd>
                              </div>
                            );
                          })}
                        </dl>
                      </div>
                      {config.cardQuote !== false && (
                        <a href={quoteUrl(p, config.quoteDetails)} target="_blank" rel="noopener noreferrer" className="aps-btn aps-btn--dark apr-card__btn">
                          Request Quote <i className="fas fa-arrow-right" />
                        </a>
                      )}
                    </div>
                  </article>
                )))}
              </div>
            ) : (
              <div className="apr-empty">
                <span className="apr-empty__icon"><i className="fas fa-magnifying-glass" /></span>
                <h3>No products found</h3>
                <p>No products found matching your search criteria.</p>
                <button type="button" className="aps-btn aps-btn--outline" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ================= CAPABILITIES ================= */}
        <section className="aps-section aps-section--alt">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">What We Offer</span>
              <h2 className="aps-title">Manufacturing Capabilities</h2>
            </div>
            <div className="apr-caps">
              {config.capabilities.map((c, i) => (
                <article key={c.title} className="apr-cap cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <span className="apr-cap__icon"><i className={`fas ${c.icon}`} /></span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <div className="apr-cap__features">
                    {c.features.map((f) => (
                      <span key={f}><i className="fas fa-check" /> {f}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PRODUCTION STATS (optional) ================= */}
        {config.stats && (
          <section className="aps-section aps-section--dark">
            <div className="aps-wrap">
              <div className="aps-head aps-head--center cg-reveal">
                <span className="aps-eyebrow">Capacity</span>
                <h2 className="aps-title">{config.statsTitle}</h2>
              </div>
              <div className="aps-stats cg-reveal" style={{ '--aps-stat-cols': config.stats.length }}>
                {config.stats.map((s) => (
                  <div key={s.label} className="aps-stat">
                    <i className={`fas ${s.icon}`} />
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= CTA ================= */}
        <section className="aps-cta">
          <div className="aps-wrap">
            <div className="aps-cta__inner cg-reveal">
              <div>
                <span className="aps-eyebrow">Get a Quote</span>
                <h2>{config.ctaTitle}</h2>
                <p>{config.ctaText}</p>
              </div>
              <div className="aps-cta__actions">
                <a href={inquiryUrl} target="_blank" rel="noopener noreferrer" className="aps-btn aps-btn--light">
                  Contact Us Today <i className="fas fa-arrow-right" />
                </a>
                <Link to={config.contactPath} className="aps-btn aps-btn--ghost">Contact Page</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Base>
  );
};

export default CatalogPage;
