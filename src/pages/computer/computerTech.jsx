import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import CclLayout, { ProductCover, TechLogo } from './CclLayout.jsx';
import { TECH, TECH_BY_KEY, projectsFor, productPath, techPath } from './computerData.js';

const ComputerTech = () => {
  const { key } = useParams();
  const tech = TECH_BY_KEY[key];

  if (!tech) return <Navigate to="/ccl#tech" replace />;

  const projects = projectsFor(tech.key);
  const here = techPath(tech.key);

  return (
    <CclLayout>
      {/* ===== Hero ===== */}
      <section className="ccl-sub-hero ccl-sub-hero-tech">
        <div className="ccl-hero-grid" aria-hidden="true" />
        <div className="ccl-hero-glow ccl-hero-glow-a" aria-hidden="true" />
        <div className="ccl-container">
          <nav className="ccl-crumbs" aria-label="Breadcrumb">
            <Link to="/ccl">Convince Computer</Link>
            <i className="fas fa-chevron-right" />
            <Link to="/ccl#tech">Technologies</Link>
            <i className="fas fa-chevron-right" />
            <span aria-current="page">{tech.name}</span>
          </nav>

          <div className="ccl-tech-hero">
            <span className="ccl-tech-hero-logo"><TechLogo tech={tech} size="xl" /></span>
            <div>
              <h1 className="ccl-sub-title">{tech.name}</h1>
              <div className="ccl-sub-lead">{tech.about}</div>
              <div className="ccl-tech-hero-meta">
                <span><b>{projects.length}</b> project{projects.length === 1 ? '' : 's'} built with {tech.name}</span>
                <Link to="/ccl#tech" className="ccl-tech-hero-back"><i className="fas fa-arrow-left" /> All technologies</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Projects ===== */}
      <section className="ccl-section">
        <div className="ccl-container">
          <div className="ccl-head">
            <span className="ccl-eyebrow">Projects</span>
            <h2 className="ccl-h2 ccl-h2-sm">Built with {tech.name}</h2>
          </div>

          {projects.length === 0 ? (
            <div className="ccl-empty">No published projects with {tech.name} yet. <Link to="/ccl#contact">Ask us about it</Link>.</div>
          ) : (
            <div className="ccl-card-grid">
              {projects.map((p, i) => (
                <Link key={p.key} to={productPath(p.key)} state={{ from: here }} className="ccl-pcard" style={{ animationDelay: `${i * 70}ms` }}>
                  <span className="ccl-pcard-media"><ProductCover product={p} /></span>
                  <span className="ccl-pcard-body">
                    <span className="ccl-pcard-tag">{p.tag}</span>
                    <span className="ccl-pcard-title">{p.title}</span>
                    <span className="ccl-pcard-desc">{p.desc}</span>
                    <span className="ccl-pcard-stack">
                      {p.stack.map((k) => (
                        <span key={k} className={`ccl-pcard-chip ${k === tech.key ? 'is-on' : ''}`}>
                          <TechLogo tech={TECH_BY_KEY[k]} size="xs" /> {TECH_BY_KEY[k].name}
                        </span>
                      ))}
                    </span>
                    <span className="ccl-pcard-cta">View details <i className="fas fa-arrow-right" /></span>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== Other technologies ===== */}
      <section className="ccl-section ccl-section-tint">
        <div className="ccl-container">
          <div className="ccl-head">
            <span className="ccl-eyebrow">Explore more</span>
            <h2 className="ccl-h2 ccl-h2-sm">Other technologies</h2>
          </div>
          <div className="ccl-tech-mini-grid">
            {TECH.filter((t) => t.key !== tech.key).map((t) => (
              <Link key={t.key} to={techPath(t.key)} className="ccl-tech-mini">
                <TechLogo tech={t} size="sm" />
                <span>{t.name}</span>
                <em>{projectsFor(t.key).length}</em>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </CclLayout>
  );
};

export default ComputerTech;
