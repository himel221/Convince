import React from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import CclLayout, { ProductCover, TechLogo } from './CclLayout.jsx';
import { PRODUCTS, PRODUCT_BY_KEY, TECH_BY_KEY, productPath, techPath } from './computerData.js';

const ComputerProduct = () => {
  const { key } = useParams();
  const location = useLocation();
  const product = PRODUCT_BY_KEY[key];

  if (!product) return <Navigate to="/ccl#products" replace />;

  const backTo = (location.state && location.state.from) || '/ccl#products';
  const backLabel = backTo.startsWith('/ccl/about') ? 'Back to About'
    : backTo.startsWith('/ccl/tech/') ? 'Back to technology' : 'Back to products';
  const others = PRODUCTS.filter((p) => p.key !== product.key);

  return (
    <CclLayout>
      {/* ===== Hero ===== */}
      <section className="ccl-sub-hero">
        <div className="ccl-hero-grid" aria-hidden="true" />
        <div className="ccl-hero-glow ccl-hero-glow-a" aria-hidden="true" />
        <div className="ccl-container">
          <nav className="ccl-crumbs" aria-label="Breadcrumb">
            <Link to="/ccl">Convince Computer</Link>
            <i className="fas fa-chevron-right" />
            <Link to="/ccl#products">Products</Link>
            <i className="fas fa-chevron-right" />
            <span aria-current="page">{product.title}</span>
          </nav>

          <div className="ccl-sub-hero-inner">
            <div className="ccl-sub-hero-copy">
              <span className="ccl-slide-tag">{product.tag}</span>
              <h1 className="ccl-sub-title">{product.title}</h1>
              <div className="ccl-sub-lead">{product.desc}</div>
              <div className="ccl-hero-actions">
                <Link to="/ccl#contact" className="ccl-btn ccl-btn-primary ccl-btn-lg">
                  Request a demo <i className="fas fa-arrow-right" />
                </Link>
                <Link to={backTo} className="ccl-btn ccl-btn-ghost ccl-btn-lg">
                  <i className="fas fa-arrow-left" /> {backLabel}
                </Link>
              </div>
            </div>
            <div className="ccl-sub-hero-media">
              <ProductCover product={product} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== Details ===== */}
      <section className="ccl-section ccl-detail">
        <div className="ccl-container ccl-detail-grid">
          <div className="ccl-detail-main">
            <span className="ccl-eyebrow">Overview</span>
            <h2 className="ccl-h2 ccl-h2-sm">What {product.title} does</h2>
            <div className="ccl-detail-text">{product.long}</div>

            <span className="ccl-eyebrow ccl-detail-eyebrow">Key features</span>
            <div className="ccl-detail-features">
              {product.features.map((f, i) => (
                <div key={f} className="ccl-detail-feature" style={{ animationDelay: `${i * 60}ms` }}>
                  <span className="ccl-detail-feature-icon"><i className="fas fa-check" /></span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="ccl-detail-side">
            <div className="ccl-side-card">
              <div className="ccl-side-title">Built with</div>
              <div className="ccl-side-stack">
                {product.stack.map((k) => {
                  const t = TECH_BY_KEY[k];
                  return (
                    <Link key={k} to={techPath(k)} className="ccl-side-tech">
                      <TechLogo tech={t} size="sm" />
                      <span>{t.name}</span>
                      <i className="fas fa-arrow-right" />
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="ccl-side-card ccl-side-cta">
              <div className="ccl-side-title">Need it tailored?</div>
              <div className="ccl-side-text">Every module can be configured to your policies, workflows and reports.</div>
              <Link to="/ccl#contact" className="ccl-btn ccl-btn-primary ccl-btn-block">Talk to our team</Link>
            </div>
          </aside>
        </div>
      </section>

      {/* ===== Other products ===== */}
      <section className="ccl-section ccl-section-tint">
        <div className="ccl-container">
          <div className="ccl-head">
            <span className="ccl-eyebrow">Explore more</span>
            <h2 className="ccl-h2 ccl-h2-sm">Other products</h2>
          </div>
          <div className="ccl-card-grid">
            {others.map((p) => (
              <Link key={p.key} to={productPath(p.key)} state={{ from: backTo }} className="ccl-pcard">
                <span className="ccl-pcard-media"><ProductCover product={p} /></span>
                <span className="ccl-pcard-body">
                  <span className="ccl-pcard-tag">{p.tag}</span>
                  <span className="ccl-pcard-title">{p.title}</span>
                  <span className="ccl-pcard-desc">{p.desc}</span>
                  <span className="ccl-pcard-cta">View details <i className="fas fa-arrow-right" /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </CclLayout>
  );
};

export default ComputerProduct;
