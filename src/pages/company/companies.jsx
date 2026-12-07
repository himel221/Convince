import React from 'react';
import { Link } from 'react-router-dom';
import Base from '../base.jsx';
import useReveal from '../useReveal.js';
import { CATEGORIES, IMG } from '../products/productsData.js';
import './companies.css'; // purono global class - rakha holo
import '../corporate.css';
import './companies-page.css';

const COMPANIES = [
  {
    id: 'apparels',
    no: '01',
    name: 'Convince Apparels Ltd.',
    short: 'Apparels',
    icon: 'fa-shirt',
    img: 'sweater1.jpg',
    category: 'apparels',
    link: '/cal',
    contact: '/cal/contact',
    focus: 'Knitwear manufacturing',
    headline: 'Export-oriented knitwear, built on automation',
    description:
      'A fully automated, Jacquard-based ready-made garments unit producing 100% export-oriented sweaters, pullovers, zipper and button cardigans, ponchos and vests for international fashion brands.',
    metrics: [
      { label: 'Established', value: '1988' },
      { label: 'Employees', value: '3,500+' },
      { label: 'Capacity', value: '1.5M units/month' },
    ],
    specialties: ['Sweaters', 'Cardigans', 'Pullovers', 'Ponchos', 'Vests'],
  },
  {
    id: 'zipper',
    no: '02',
    name: 'Convince Zipper & Accessories Ltd.',
    short: 'Zipper & Accessories',
    icon: 'fa-grip-lines-vertical',
    img: 'zipper.jpg',
    category: 'zipper',
    link: '/cza',
    contact: '/cza/contact',
    focus: 'Zippers & garment trims',
    headline: 'Certified zippers and trims, made in-house',
    description:
      'A vertically integrated zipper manufacturing unit producing vislon, nylon and metal zippers certified by leading testing institutions such as SGS and OEKO-TEX, along with tapes, cords and garment accessories.',
    metrics: [
      { label: 'Established', value: '1988' },
      { label: 'Employees', value: '900+' },
      { label: 'Capacity', value: '5M pcs/month' },
    ],
    specialties: ['Vislon Zippers', 'Nylon Zippers', 'Metal Zippers', 'Tapes & Cords', 'Accessories'],
  },
  {
    id: 'dyeing',
    no: '03',
    name: 'Convince Dyeing Industries Ltd.',
    short: 'Dyeing',
    icon: 'fa-palette',
    img: 'dyeing.jpg',
    category: 'dyeing',
    link: '/cdl',
    contact: '/cdl/contact',
    focus: 'Yarn dyeing',
    headline: 'Precise colour, at industrial scale',
    description:
      'An acrylic yarn dyeing unit equipped with a modern laboratory for precise colour matching and testing, with a dyeing capacity of 40,000 lbs per day and a focus on responsible processes.',
    metrics: [
      { label: 'Established', value: '1988' },
      { label: 'Employees', value: '600+' },
      { label: 'Capacity', value: '40,000 lbs/day' },
    ],
    specialties: ['Acrylic Yarn Dyeing', 'Colour Matching', 'Lab Testing', 'Bulk Dyeing'],
  },
  {
    id: 'computer',
    no: '04',
    name: 'Convince Computer Ltd.',
    short: 'Computer',
    icon: 'fa-laptop-code',
    img: 'CCL.jpg',
    category: 'software',
    link: '/ccl',
    contact: '/ccl',
    focus: 'Software & ERP',
    headline: 'Software that runs modern businesses',
    description:
      'A multifaceted custom software development firm focused on Enterprise Resource Planning (ERP) systems, HR and payroll, web and mobile applications, and IT consultancy for every type of business.',
    metrics: [
      { label: 'Established', value: '2000' },
      { label: 'Team', value: '100+' },
      { label: 'Delivered', value: '100+ projects' },
    ],
    specialties: ['ERP Systems', 'HR & Payroll', 'Web Development', 'Mobile Apps', 'IT Consultancy'],
  },
];

// Protita company r 3 ta product picture (Products page er data theke)
const productsFor = (categoryId) =>
  (CATEGORIES.find((c) => c.id === categoryId)?.products || []).filter((p) => p.img).slice(0, 3);

const BENEFITS = [
  { icon: 'fa-bolt', title: 'Shorter lead times', text: 'Coordinated scheduling across dyeing, knitting and trims removes waiting between suppliers.' },
  { icon: 'fa-circle-check', title: 'End-to-end quality', text: 'One quality standard and full traceability at every stage of production.' },
  { icon: 'fa-coins', title: 'Cost efficiency', text: 'Shared resources and in-house inputs keep costs competitive for our buyers.' },
];

const Companies = () => {
  useReveal();

  const hero = (
    <section className="cg-hero">
      <img className="cg-hero__bg" src={IMG('yarn.jpg')} alt="" aria-hidden="true" />
      <div className="cg-hero__shade" />
      <div className="cg-hero__frame" aria-hidden="true">CG</div>
      <div className="cg-wrap cg-hero__inner">
        <ol className="cg-crumbs">
          <li><Link to="/">Home</Link></li>
          <li><i className="fas fa-chevron-right" /></li>
          <li>Companies</li>
        </ol>
        <span className="cg-eyebrow">Our Companies</span>
        <h1 className="cg-hero__title">Four Companies, <span>One Vision</span></h1>
        <p className="cg-hero__text">
          From coloured yarn to finished garments, trims and enterprise software, each Convince
          company leads in its field, and together they form one integrated value chain.
        </p>
        <div className="cg-hero__actions">
          <a href="#company-profiles" className="cg-btn cg-btn--light">
            Explore Companies <i className="fas fa-arrow-down" />
          </a>
          <Link to="/contact" className="cg-btn cg-btn--ghost">Partner With Us</Link>
        </div>
      </div>
    </section>
  );

  return (
    <Base hero={hero} flush>
      <div className="cg-page co-page">
        {/* ---------- Quick jump ---------- */}
        <nav className="co-jump" aria-label="Jump to company">
          <div className="cg-wrap">
            <div className="co-jump__grid">
              {COMPANIES.map((c, i) => (
                <a key={c.id} href={`#${c.id}`} className="co-jump__item cg-reveal" style={{ '--cg-delay': `${i * 0.06}s` }}>
                  <span className="co-jump__icon"><i className={`fas ${c.icon}`} /></span>
                  <span className="co-jump__text">
                    <small>Company {c.no}</small>
                    <strong>{c.short}</strong>
                  </span>
                  <i className="fas fa-arrow-down co-jump__arrow" />
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* ---------- Company profiles ---------- */}
        <section className="cg-section co-profiles" id="company-profiles">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">Company Profiles</span>
              <h2 className="cg-title">Strategic business units</h2>
              <p className="cg-lead">Integrated operations delivering excellence across the value chain.</p>
            </div>

            {COMPANIES.map((c, i) => {
              const items = productsFor(c.category);
              return (
                <article key={c.id} id={c.id} className={`co-profile ${i % 2 ? 'co-profile--flip' : ''}`}>
                  <div className="co-profile__media cg-reveal">
                    <div className="co-profile__img">
                      <img src={IMG(c.img)} alt={c.name} loading="lazy" />
                      <span className="co-profile__no">{c.no}</span>
                    </div>
                    {items.length > 0 && (
                      <div className="co-profile__thumbs">
                        {items.map((p) => (
                          <Link key={p.code} to={c.category === 'software' ? (p.link || c.link) : `/products`} className="co-thumb" title={p.name}>
                            <img src={IMG(p.img)} alt={p.name} loading="lazy" />
                            <span>{p.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="co-profile__body cg-reveal" style={{ '--cg-delay': '0.12s' }}>
                    <span className="co-profile__tag"><i className={`fas ${c.icon}`} /> {c.focus}</span>
                    <h3>{c.name}</h3>
                    <p className="co-profile__headline">{c.headline}</p>
                    <p className="co-profile__desc">{c.description}</p>

                    <dl className="co-metrics">
                      {c.metrics.map((m) => (
                        <div key={m.label}>
                          <dt>{m.label}</dt>
                          <dd>{m.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <ul className="co-specs">
                      {c.specialties.map((s) => <li key={s}><i className="fas fa-check" /> {s}</li>)}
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
        </section>

        {/* ---------- Integration ---------- */}
        <section className="cg-section cg-section--dark">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">Vertical Integration</span>
              <h2 className="cg-title">How our companies work together</h2>
              <p className="cg-lead">Seamless coordination across our business units creates efficiency and control that single suppliers can&apos;t match.</p>
            </div>

            <ol className="co-flow">
              {[COMPANIES[2], COMPANIES[0], COMPANIES[1], COMPANIES[3]].map((c, i) => (
                <li key={c.id} className="co-flow__node cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <span className="co-flow__icon"><i className={`fas ${c.icon}`} /></span>
                  <strong>{c.short}</strong>
                  <small>{['Colours the yarn', 'Knits the garment', 'Supplies the trims', 'Connects it all'][i]}</small>
                </li>
              ))}
            </ol>

            <div className="co-benefits">
              {BENEFITS.map((b, i) => (
                <div key={b.title} className="co-benefit cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <i className={`fas ${b.icon}`} />
                  <h4>{b.title}</h4>
                  <p>{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Comparison table ---------- */}
        <section className="cg-section">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">At a Glance</span>
              <h2 className="cg-title">Our companies side by side</h2>
            </div>
            <div className="co-table-wrap cg-reveal">
              <table className="co-table">
                <thead>
                  <tr>
                    <th scope="col">Company</th>
                    <th scope="col">Focus</th>
                    <th scope="col">Established</th>
                    <th scope="col">People</th>
                    <th scope="col">Capacity</th>
                    <th scope="col"><span className="co-sr">Link</span></th>
                  </tr>
                </thead>
                <tbody>
                  {COMPANIES.map((c) => (
                    <tr key={c.id}>
                      <th scope="row">
                        <span className="co-table__icon"><i className={`fas ${c.icon}`} /></span>
                        {c.name}
                      </th>
                      <td data-label="Focus">{c.focus}</td>
                      <td data-label="Established">{c.metrics[0].value}</td>
                      <td data-label="People">{c.metrics[1].value}</td>
                      <td data-label="Capacity">{c.metrics[2].value}</td>
                      <td>
                        <Link to={c.link} className="co-table__link" aria-label={`Visit ${c.name}`}>
                          Visit <i className="fas fa-arrow-right" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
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
