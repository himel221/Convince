import React from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import CclLayout, { ServiceArt, TechLogo } from './CclLayout.jsx';
import { SERVICES, SERVICE_BY_KEY, ENGAGEMENTS, TECH_BY_KEY, servicePath, techPath } from './computerData.js';

const ComputerService = () => {
  const { key } = useParams();
  const location = useLocation();
  const service = SERVICE_BY_KEY[key];
  // Back button returns to the page the visitor came from (e.g. About CCL)
  const backTo = (location.state && location.state.from) || '/ccl#services';
  const backLabel = backTo.startsWith('/ccl/about') ? 'Back to About' : 'All services';

  if (!service) return <Navigate to="/ccl#services" replace />;

  const index = SERVICES.indexOf(service);
  const others = SERVICES.filter((s) => s.key !== service.key);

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
            <Link to="/ccl#services">Services</Link>
            <i className="fas fa-chevron-right" />
            <span aria-current="page">{service.title}</span>
          </nav>

          <div className="ccl-sub-hero-inner">
            <div className="ccl-sub-hero-copy">
              <span className="ccl-slide-tag">Service {String(index + 1).padStart(2, '0')}</span>
              <h1 className="ccl-sub-title">{service.title}</h1>
              <div className="ccl-sub-lead">{service.promise} {service.desc}</div>
              <div className="ccl-hero-actions">
                <Link to="/ccl#contact" className="ccl-btn ccl-btn-primary ccl-btn-lg">
                  Discuss your project <i className="fas fa-arrow-right" />
                </Link>
                <Link to={backTo} className="ccl-btn ccl-btn-ghost ccl-btn-lg">
                  <i className="fas fa-arrow-left" /> {backLabel}
                </Link>
              </div>
            </div>
            <div className="ccl-sd-hero-art">
              <ServiceArt service={service} index={index} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== Overview + at a glance ===== */}
      <section className="ccl-section">
        <div className="ccl-container ccl-sd-overview">
          <div>
            <span className="ccl-eyebrow">Overview</span>
            <h2 className="ccl-h2 ccl-h2-sm">{service.promise}</h2>
            <div className="ccl-detail-text">{service.overview}</div>

            <div className="ccl-sd-benefits">
              {service.benefits.map((b, i) => (
                <div key={b.title} className="ccl-sd-benefit" style={{ animationDelay: `${i * 80}ms` }}>
                  <span className="ccl-sd-benefit-icon"><i className={`fas ${b.icon}`} /></span>
                  <div className="ccl-sd-benefit-title">{b.title}</div>
                  <div className="ccl-sd-benefit-desc">{b.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <aside className="ccl-sd-glance">
            <div className="ccl-side-title">At a glance</div>
            <div className="ccl-sd-glance-row">
              <span className="ccl-svc-label">You receive</span>
              <div className="ccl-zz-deliv">
                {service.deliverables.map((d, k) => <span key={d}><b>{String(k + 1).padStart(2, '0')}</b>{d}</span>)}
              </div>
            </div>
            {service.stack.length > 0 && (
              <div className="ccl-sd-glance-row">
                <span className="ccl-svc-label">Typical stack</span>
                <div className="ccl-zz-stack">
                  {service.stack.map((k) => (
                    <Link key={k} to={techPath(k)} className="ccl-zz-chip">
                      <TechLogo tech={TECH_BY_KEY[k]} size="xs" /> {TECH_BY_KEY[k].name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <div className="ccl-sd-glance-row">
              <span className="ccl-svc-label">Engagement</span>
              <div className="ccl-sd-glance-models">
                {ENGAGEMENTS.map((m) => <span key={m.title}><i className={`fas ${m.icon}`} /> {m.title}</span>)}
              </div>
            </div>
            <Link to="/ccl#contact" className="ccl-btn ccl-btn-primary ccl-btn-block">Get a free consultation</Link>
          </aside>
        </div>
      </section>

      {/* ===== What's included ===== */}
      <section className="ccl-section ccl-section-tint">
        <div className="ccl-container">
          <div className="ccl-head">
            <span className="ccl-eyebrow">Scope</span>
            <h2 className="ccl-h2 ccl-h2-sm">What&rsquo;s included</h2>
          </div>
          <div className="ccl-sd-includes">
            {service.includes.map((it, i) => (
              <div key={it} className="ccl-sd-include" style={{ animationDelay: `${i * 70}ms` }}>
                <span className="ccl-sd-include-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="ccl-sd-include-text">{it}</span>
                <i className="fas fa-check" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Approach ===== */}
      <section className="ccl-section">
        <div className="ccl-container">
          <div className="ccl-head">
            <span className="ccl-eyebrow">Approach</span>
            <h2 className="ccl-h2 ccl-h2-sm">How we deliver {service.title.toLowerCase()}</h2>
          </div>
          <ol className="ccl-sd-steps">
            {service.approach.map((st, i) => (
              <li key={st.title} className="ccl-sd-step">
                <span className="ccl-sd-step-num">{i + 1}</span>
                <span className="ccl-sd-step-title">{st.title}</span>
                <span className="ccl-sd-step-desc">{st.desc}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== CTA band ===== */}
      <section className="ccl-sd-cta">
        <div className="ccl-container ccl-sd-cta-inner">
          <div>
            <h2 className="ccl-h2 ccl-h2-sm">Ready to start your {service.title.toLowerCase()} project?</h2>
            <div className="ccl-sd-cta-sub">Tell us what you need. We will reply within one business day with next steps.</div>
          </div>
          <Link to="/ccl#contact" className="ccl-btn ccl-btn-primary ccl-btn-lg">
            Talk to our team <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </section>

      {/* ===== Other services ===== */}
      <section className="ccl-section ccl-section-tint">
        <div className="ccl-container">
          <div className="ccl-head">
            <span className="ccl-eyebrow">Explore more</span>
            <h2 className="ccl-h2 ccl-h2-sm">Other services</h2>
          </div>
          <div className="ccl-sd-others">
            {others.map((s) => (
              <Link key={s.key} to={servicePath(s.key)} className="ccl-sd-other">
                <span className="ccl-sd-other-icon"><i className={`fas ${s.icon}`} /></span>
                <span className="ccl-sd-other-title">{s.title}</span>
                <span className="ccl-sd-other-desc">{s.promise}</span>
                <span className="ccl-pcard-cta">View details <i className="fas fa-arrow-right" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </CclLayout>
  );
};

export default ComputerService;
