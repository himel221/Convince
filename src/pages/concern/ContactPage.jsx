// ContactPage.jsx - Concern (Apparels / Zipper ...) er shared contact page
// Company-specific text `config` prop theke ashe; `Base` = oi company r header/footer.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../useReveal.js';
import './contact.css';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

const INFO = {
  address: 'Plot# 68-71, Block# K, Rupnagar, Section: 2, Mirpur, Dhaka-1216',
  phones: ['9023886', '9002584', '8031776', '8057457'],
  fax: '880-2-9010401',
  email: 'info@convincebd.com',
};

const PEOPLE = [
  {
    name: 'Mr. Rafez Alam Chowdhury',
    role: 'Managing Director',
    img: 'rafez.jpg',
    cell: '+88 01780 154949',
    email: 'info@convincebd.com',
  },
  {
    name: 'Rashik Alam Chowdhury',
    role: 'Director',
    img: 'rashik.jpg',
    cell: '+88 01780 154949',
    email: 'info@convincebd.com',
  },
];

const HOURS = [
  { icon: 'fa-clock', title: 'Saturday - Thursday', text: '9:00 AM - 6:00 PM' },
  { icon: 'fa-calendar-xmark', title: 'Friday', text: 'Closed' },
  { icon: 'fa-headset', title: 'Emergency Support', text: '24/7 Available' },
];

const MAP_QUERY = 'Convince Group, Rupnagar, Mirpur, Dhaka 1216';
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

// Dhaka land-line: +880 2 xxxxxxx
const telHref = (num) => `tel:+8802${num.replace(/\D/g, '')}`;

const gmail = (to, subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;


const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

const ContactPage = ({ Base, config }) => {
  useReveal();
  const QUOTE_URL = gmail('info@convincebd.com', config.quote.subject, config.quote.body);
  const MEETING_URL = gmail('info@convincebd.com', config.meeting.subject, config.meeting.body);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Please enter a valid email';
    if (!form.subject.trim()) er.subject = 'Please add a subject';
    if (form.message.trim().length < 10) er.message = 'Message should be at least 10 characters';
    return er;
  };

  // Submit -> shob details shoho Gmail compose draft new tab e open hoy
  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    const body = [`Name: ${form.name}`, `Email: ${form.email}`, '', form.message].join('\n');
    window.open(gmail(INFO.email, `[${config.subjectTag}] ${form.subject}`, body), '_blank', 'noopener,noreferrer');
    setSent(true);
    setForm(EMPTY_FORM);
  };

  return (
    <Base flush>
      <div className="aps-page ac-page">
        {/* ================= HERO ================= */}
        <section className="ac-hero">
          <img className="ac-hero__bg" src={IMG('contact-hero.jpg')} alt="" aria-hidden="true" />
          <div className="ac-hero__shade" />
          <div className="aps-wrap ac-hero__inner">
            <ol className="ac-crumbs">
              <li><Link to={config.home}>{config.shortName}</Link></li>
              <li><i className="fas fa-chevron-right" /></li>
              <li>Contact Us</li>
            </ol>
            <span className="aps-eyebrow ac-hero__eyebrow">Contact Us</span>
            <h1 className="ac-hero__title">{config.heroTitle[0]} <span>{config.heroTitle[1]}</span></h1>
            <p className="ac-hero__text">
              Get in touch with our team for inquiries, support, or collaboration. We&apos;ll respond to your
              inquiry within 24 hours.
            </p>
            <div className="ac-hero__actions">
              <a href="#ac-form" className="aps-btn aps-btn--light">
                Send a Message <i className="fas fa-arrow-right" />
              </a>
              <a href={telHref(INFO.phones[0])} className="aps-btn aps-btn--ghost">
                <i className="fas fa-phone" /> Call Us
              </a>
            </div>
          </div>
        </section>

        {/* ================= QUICK CARDS ================= */}
        <section className="ac-quick">
          <div className="aps-wrap">
            <div className="ac-quick__grid">
              <a href={telHref(INFO.phones[0])} className="ac-quick__card cg-reveal">
                <span className="ac-quick__icon"><i className="fas fa-phone" /></span>
                <span className="ac-quick__label">Call Us</span>
                <strong>+880 2 {INFO.phones[0]}</strong>
                <small>Sat – Thu, 9 AM – 6 PM</small>
              </a>
              <a href={`mailto:${INFO.email}`} className="ac-quick__card cg-reveal" style={{ '--cg-delay': '0.08s' }}>
                <span className="ac-quick__icon"><i className="fas fa-envelope" /></span>
                <span className="ac-quick__label">Email Us</span>
                <strong>{INFO.email}</strong>
                <small>Reply within 24 hours</small>
              </a>
              <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="ac-quick__card cg-reveal" style={{ '--cg-delay': '0.16s' }}>
                <span className="ac-quick__icon"><i className="fas fa-location-dot" /></span>
                <span className="ac-quick__label">Visit Us</span>
                <strong>Rupnagar, Mirpur</strong>
                <small>Dhaka-1216, Bangladesh</small>
              </a>
              <div className="ac-quick__card cg-reveal" style={{ '--cg-delay': '0.24s' }}>
                <span className="ac-quick__icon"><i className="fas fa-fax" /></span>
                <span className="ac-quick__label">Fax</span>
                <strong>{INFO.fax}</strong>
                <small>Office fax line</small>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FORM + INFO ================= */}
        <section className="ac-section" id="ac-form">
          <div className="aps-wrap ac-main">
            <div className="ac-form-card cg-reveal">
              <span className="aps-eyebrow">Send Us a Message</span>
              <h2 className="aps-title">How can we help you?</h2>
              <p className="ac-form-card__lead">
                We&apos;re here to help and answer any questions you might have. We look forward to hearing from you.
              </p>

              {sent && (
                <div className="ac-alert" role="status">
                  <i className="fas fa-circle-check" />
                  <div>
                    <strong>Thank you for your message!</strong>
                    <span>We opened an email draft in a new tab. Press &quot;Send&quot; there and we will get back to you soon.</span>
                  </div>
                  <button type="button" onClick={() => setSent(false)} aria-label="Dismiss">
                    <i className="fas fa-xmark" />
                  </button>
                </div>
              )}

              <form className="ac-form" onSubmit={onSubmit} noValidate>
                <div className="ac-field">
                  <label htmlFor="ac-name">Full name <em>*</em></label>
                  <input id="ac-name" name="name" value={form.name} onChange={onChange} placeholder="Your Full Name" className={errors.name ? 'has-error' : ''} />
                  {errors.name && <small>{errors.name}</small>}
                </div>
                <div className="ac-field">
                  <label htmlFor="ac-email">Email address <em>*</em></label>
                  <input id="ac-email" type="email" name="email" value={form.email} onChange={onChange} placeholder="you@company.com" className={errors.email ? 'has-error' : ''} />
                  {errors.email && <small>{errors.email}</small>}
                </div>
                <div className="ac-field ac-field--full">
                  <label htmlFor="ac-subject">Subject <em>*</em></label>
                  <input id="ac-subject" name="subject" value={form.subject} onChange={onChange} placeholder="What is your message about?" className={errors.subject ? 'has-error' : ''} />
                  {errors.subject && <small>{errors.subject}</small>}
                </div>
                <div className="ac-field ac-field--full">
                  <label htmlFor="ac-message">Message <em>*</em></label>
                  <textarea id="ac-message" name="message" rows="6" value={form.message} onChange={onChange} placeholder="Tell us about your product, quantities and timelines…" className={errors.message ? 'has-error' : ''} />
                  {errors.message && <small>{errors.message}</small>}
                </div>
                <div className="ac-form__foot ac-field--full">
                  <p><i className="fas fa-lock" /> Your information is kept confidential.</p>
                  <button type="submit" className="aps-btn aps-btn--primary">
                    Send Message <i className="fas fa-paper-plane" />
                  </button>
                </div>
              </form>
            </div>

            <aside className="ac-info cg-reveal" style={{ '--cg-delay': '0.12s' }}>
              <div className="ac-info__head">
                <h3>{config.companyTitle || 'CONVINCE GROUP LTD.'}</h3>
                <p>{config.tagline}</p>
                <span>{config.specialty}</span>
              </div>

              <ul className="ac-info__list">
                <li>
                  <i className="fas fa-location-dot" />
                  <div>
                    <span>Office Address</span>
                    <p>{INFO.address}</p>
                  </div>
                </li>
                <li>
                  <i className="fas fa-phone" />
                  <div>
                    <span>Phone Numbers</span>
                    <div className="ac-info__phones">
                      {INFO.phones.map((p) => <a key={p} href={telHref(p)}>{p}</a>)}
                    </div>
                  </div>
                </li>
                <li>
                  <i className="fas fa-fax" />
                  <div>
                    <span>Fax</span>
                    <p>{INFO.fax}</p>
                  </div>
                </li>
                <li>
                  <i className="fas fa-envelope" />
                  <div>
                    <span>Email</span>
                    <a href={`mailto:${INFO.email}`}>{INFO.email}</a>
                  </div>
                </li>
              </ul>

              <div className="ac-info__hours">
                {HOURS.map((h) => (
                  <div key={h.title}>
                    <span><i className={`fas ${h.icon}`} /> {h.title}</span>
                    <strong>{h.text}</strong>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* ================= KEY PEOPLE ================= */}
        <section className="ac-section ac-section--alt">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Key Contacts</span>
              <h2 className="aps-title">Talk directly to our leadership</h2>
            </div>
            <div className="ac-people">
              {PEOPLE.map((p, i) => (
                <article key={p.name} className="ac-person cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <div className="ac-person__img">
                    <img
                      src={IMG(p.img)}
                      alt={p.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(p.name)}&size=300&background=0b1120&color=fff&bold=true`;
                      }}
                    />
                  </div>
                  <div className="ac-person__body">
                    <span className="ac-person__role">{p.role}</span>
                    <h3>{p.name}</h3>
                    <a href={`tel:${p.cell.replace(/\s/g, '')}`}><i className="fas fa-mobile-alt" /> {p.cell}</a>
                    <a href={`mailto:${p.email}`}><i className="fas fa-envelope" /> {p.email}</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= MAP ================= */}
        <section className="ac-map">
          <iframe
            src={MAP_EMBED}
            title="Convince Group Office Location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="aps-wrap ac-map__wrap">
            <div className="ac-map__card cg-reveal">
              <span className="aps-eyebrow">Find Us Here</span>
              <h3>Visit our office at Mirpur, Dhaka</h3>
              <p>{INFO.address}</p>
              <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="aps-btn aps-btn--primary">
                Get Directions <i className="fas fa-diamond-turn-right" />
              </a>
            </div>
          </div>
        </section>

        {/* ================= WORKING HOURS ================= */}
        <section className="ac-section">
          <div className="aps-wrap">
            <div className="aps-head aps-head--center cg-reveal">
              <span className="aps-eyebrow">Working Hours</span>
              <h2 className="aps-title">When you can reach us</h2>
            </div>
            <div className="ac-hours">
              {HOURS.map((h, i) => (
                <div key={h.title} className="ac-hours__card cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
                  <span className="ac-hours__icon"><i className={`fas ${h.icon}`} /></span>
                  <div>
                    <h4>{h.title}</h4>
                    <p>{h.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="ac-cta">
          <div className="aps-wrap">
            <div className="ac-cta__inner cg-reveal">
              <div>
                <span className="aps-eyebrow">Work With Us</span>
                <h2>Ready to Work With Us?</h2>
                <p>{config.ctaText}</p>
              </div>
              <div className="ac-cta__actions">
                <a href={QUOTE_URL} target="_blank" rel="noopener noreferrer" className="aps-btn aps-btn--light">
                  Request a Quote <i className="fas fa-arrow-right" />
                </a>
                <a href={MEETING_URL} target="_blank" rel="noopener noreferrer" className="aps-btn aps-btn--ghost">
                  <i className="fas fa-calendar-check" /> Schedule a Meeting
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Base>
  );
};

export default ContactPage;
