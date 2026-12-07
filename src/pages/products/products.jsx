// Products.jsx - Convince Group product catalogue (monochrome corporate theme)
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Base from '../base.jsx';
import useReveal from '../useReveal.js';
import { CATEGORIES, ALL_PRODUCTS, IMG, quoteUrl } from './productsData.js';
import './products.css'; // purono global class (zproducts page o use kore) - rakha holo
import '../corporate.css';
import './products-page.css';

const PROCESS = [
  { icon: 'fa-clipboard-list', title: 'Requirement', text: 'Share your design, specs and target quantities with our merchandising team.' },
  { icon: 'fa-flask', title: 'Sampling & Lab', text: 'Prototypes, lab dips and trims are developed and approved with you.' },
  { icon: 'fa-industry', title: 'Production', text: 'Bulk production on modern lines with in-line quality checks.' },
  { icon: 'fa-truck-fast', title: 'Inspection & Delivery', text: 'Final inspection, compliant packing and on-time shipment.' },
];

const ProductArt = ({ product, className = '' }) => (
  product.img ? (
    <img src={IMG(product.img)} alt={product.name} loading="lazy" className={className} />
  ) : (
    <div className={`pd-art ${className}`} aria-hidden="true">
      <i className={`fas ${product.icon || 'fa-cube'}`} />
    </div>
  )
);

const Products = () => {
  const [active, setActive] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const catalogRef = useRef(null);

  const counts = useMemo(() => {
    const c = { all: ALL_PRODUCTS.length };
    CATEGORIES.forEach((cat) => { c[cat.id] = cat.products.length; });
    return c;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PRODUCTS.filter((p) => {
      if (active !== 'all' && p.categoryId !== active) return false;
      if (!q) return true;
      return [p.name, p.code, p.description, p.categoryName, ...(p.features || [])]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [active, query]);

  useReveal([active, query]);

  // Modal open thakle: Esc e bondho, page scroll lock
  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [selected]);

  const browseCategory = (id) => {
    setActive(id);
    setQuery('');
    if (catalogRef.current) {
      const top = catalogRef.current.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const openQuote = (product) => window.open(quoteUrl(product), '_blank', 'noopener,noreferrer');

  const activeCategory = CATEGORIES.find((c) => c.id === active);

  const hero = (
    <section className="cg-hero pd-hero">
      <img className="cg-hero__bg" src={IMG('sweater2.jpg')} alt="" aria-hidden="true" />
      <div className="cg-hero__shade" />
      <div className="cg-hero__frame" aria-hidden="true">CG</div>
      <div className="cg-wrap cg-hero__inner">
        <ol className="cg-crumbs">
          <li><Link to="/">Home</Link></li>
          <li><i className="fas fa-chevron-right" /></li>
          <li>Products</li>
        </ol>
        <span className="cg-eyebrow">Our Products</span>
        <h1 className="cg-hero__title">Quality Products, <span>Crafted for the World</span></h1>
        <p className="cg-hero__text">
          From knitwear and zippers to dyeing and enterprise software, explore the complete
          range made by the companies of Convince Group.
        </p>
        <div className="pd-hero__chips">
          <span><strong>{ALL_PRODUCTS.length}+</strong> Products</span>
          <span><strong>{CATEGORIES.length}</strong> Categories</span>
          <span><strong>25+</strong> Export Countries</span>
        </div>
      </div>
    </section>
  );

  return (
    <Base hero={hero} flush>
      <div className="cg-page pd-page">
        {/* ---------- Category showcase ---------- */}
        <section className="cg-section">
          <div className="cg-wrap">
            <div className="cg-head cg-head--split cg-reveal">
              <div>
                <span className="cg-eyebrow">Categories</span>
                <h2 className="cg-title">Four industries, one trusted source</h2>
                <p className="cg-lead">Choose a category to browse its products, or visit the company page for full details.</p>
              </div>
            </div>

            <div className="pd-cats">
              {CATEGORIES.map((cat, i) => (
                <article key={cat.id} className="pd-cat cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
                  <img src={IMG(cat.cover)} alt={cat.fullName} loading="lazy" className="pd-cat__img" />
                  <div className="pd-cat__shade" />
                  <div className="pd-cat__body">
                    <span className="pd-cat__count">{String(cat.products.length).padStart(2, '0')} Products</span>
                    <h3><i className={`fas ${cat.icon}`} /> {cat.fullName}</h3>
                    <p>{cat.description}</p>
                    <div className="pd-cat__actions">
                      <button type="button" className="cg-btn cg-btn--light" onClick={() => browseCategory(cat.id)}>
                        Browse <i className="fas fa-arrow-down" />
                      </button>
                      <Link to={cat.link} className="pd-cat__link">
                        Company page <i className="fas fa-arrow-right" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Catalogue ---------- */}
        <section className="cg-section cg-section--alt pd-catalog" ref={catalogRef} id="catalog">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center">
              <span className="cg-eyebrow">Catalogue</span>
              <h2 className="cg-title">{activeCategory ? activeCategory.fullName : 'All Products'}</h2>
              <p className="cg-lead">
                {activeCategory ? activeCategory.description : 'Every product across our four companies, in one place.'}
              </p>
            </div>

            <div className="pd-toolbar">
              <div className="pd-tabs" role="tablist" aria-label="Product categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={active === 'all'}
                  className={`pd-tab ${active === 'all' ? 'is-active' : ''}`}
                  onClick={() => setActive('all')}
                >
                  All <span>{counts.all}</span>
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active === cat.id}
                    className={`pd-tab ${active === cat.id ? 'is-active' : ''}`}
                    onClick={() => setActive(cat.id)}
                  >
                    <i className={`fas ${cat.icon}`} /> {cat.name} <span>{counts[cat.id]}</span>
                  </button>
                ))}
              </div>
              <label className="pd-search">
                <i className="fas fa-magnifying-glass" />
                <input
                  type="search"
                  placeholder="Search by name, code or feature…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search products"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                    <i className="fas fa-xmark" />
                  </button>
                )}
              </label>
            </div>

            <p className="pd-result">
              Showing <strong>{filtered.length}</strong> of {counts.all} products
            </p>

            {filtered.length > 0 ? (
              <div className="pd-grid">
                {filtered.map((p, i) => (
                  <article
                    key={p.code}
                    className="pd-card cg-reveal"
                    style={{ '--cg-delay': `${(i % 4) * 0.06}s` }}
                  >
                    <button type="button" className="pd-card__media" onClick={() => setSelected(p)} aria-label={`View ${p.name}`}>
                      <ProductArt product={p} className="pd-card__img" />
                      <span className="pd-card__code">{p.code}</span>
                      <span className="pd-card__view"><i className="fas fa-expand" /> Quick view</span>
                    </button>
                    <div className="pd-card__body">
                      <span className="pd-card__cat"><i className={`fas ${p.categoryIcon}`} /> {p.categoryName}</span>
                      <h3>{p.name}</h3>
                      <p>{p.description}</p>
                      <ul className="pd-chips">
                        {p.features.slice(0, 3).map((f) => <li key={f}>{f}</li>)}
                      </ul>
                    </div>
                    <div className="pd-card__foot">
                      <button type="button" className="pd-card__details" onClick={() => setSelected(p)}>
                        Details <i className="fas fa-arrow-right" />
                      </button>
                      <button type="button" className="pd-card__quote" onClick={() => openQuote(p)}>
                        <i className="fas fa-file-invoice" /> Get Quote
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="pd-empty">
                <i className="fas fa-box-open" />
                <h3>No products found</h3>
                <p>Try a different keyword or browse all categories.</p>
                <button type="button" className="cg-btn cg-btn--dark" onClick={() => { setActive('all'); setQuery(''); }}>
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ---------- Process ---------- */}
        <section className="cg-section cg-section--dark">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">How Ordering Works</span>
              <h2 className="cg-title">From enquiry to delivery</h2>
              <p className="cg-lead">A transparent, four-step process designed around your timelines.</p>
            </div>
            <div className="pd-process">
              {PROCESS.map((s, i) => (
                <div key={s.title} className="pd-step cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <span className="pd-step__no">{String(i + 1).padStart(2, '0')}</span>
                  <i className={`fas ${s.icon}`} />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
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
                <h2>Need a custom product or bulk order?</h2>
                <p>Tell us your specifications. Our team will get back to you with pricing, MOQ and lead time within 24 hours.</p>
              </div>
              <div className="cg-cta__actions">
                <button type="button" className="cg-btn cg-btn--light" onClick={() => openQuote(null)}>
                  Request a Quote <i className="fas fa-arrow-right" />
                </button>
                <Link to="/contact" className="cg-btn cg-btn--ghost">Contact Sales</Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ---------- Quick view modal ---------- */}
      {selected && (
        <div className="pd-modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={() => setSelected(null)}>
          <div className="pd-modal__box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="pd-modal__close" onClick={() => setSelected(null)} aria-label="Close">
              <i className="fas fa-xmark" />
            </button>
            <div className="pd-modal__media">
              <ProductArt product={selected} className="pd-modal__img" />
            </div>
            <div className="pd-modal__body">
              <span className="pd-card__cat"><i className={`fas ${selected.categoryIcon}`} /> {selected.categoryName}</span>
              <h3>{selected.name}</h3>
              <span className="pd-modal__code">Product code: {selected.code}</span>
              <p>{selected.long || selected.description}</p>
              <h4>Key features</h4>
              <ul className="pd-modal__list">
                {(selected.allFeatures || selected.features).map((f) => (
                  <li key={f}><i className="fas fa-check" /> {f}</li>
                ))}
              </ul>
              <div className="pd-modal__company">
                <i className="fas fa-building" /> Manufactured by <strong>{selected.company}</strong>
              </div>
              <div className="pd-modal__actions">
                <button type="button" className="cg-btn cg-btn--dark" onClick={() => openQuote(selected)}>
                  Request Quote <i className="fas fa-arrow-right" />
                </button>
                <Link to={selected.link} className="cg-btn cg-btn--outline" onClick={() => setSelected(null)}>
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </Base>
  );
};

export default Products;
