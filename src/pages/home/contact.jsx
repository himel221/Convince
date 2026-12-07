// Contact.jsx - Convince Group contact page (monochrome corporate theme)
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Base from '../base.jsx';
import useReveal from '../useReveal.js';
import { CONTACT as CCL_CONTACT } from '../computer/computerData.js';
import './contact.css'; // purono style - rakha holo (global class)
import '../corporate.css';
import './contact-page.css';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

const INFO = {
  company: 'Convince Group',
  address: 'Plot# 68-71, Block# K, Rupnagar, Section 2, Mirpur, Dhaka-1216, Bangladesh',
  phones: ['9023886', '9002584', '8031776', '8057457'],
  fax: '880-2-9010401',
  email: 'info@convincebd.com',
  hours: [
    { day: 'Saturday – Thursday', time: '9:00 AM – 6:00 PM' },
    { day: 'Friday', time: 'Closed' },
  ],
};

const MAP_QUERY = 'Convince Group, Rupnagar, Mirpur, Dhaka 1216';
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

// Dhaka land-line: +880 2 xxxxxxx
const telHref = (num) => `tel:+8802${num.replace(/\D/g, '')}`;

const PEOPLE = [
  {
    name: 'Mr. Rafez Alam Chowdhury',
    role: 'Chairman & Managing Director',
    img: 'rafez.jpg',
    cell: '+88 01780 154949',
    email: 'info@convincebd.com',
  },
  {
    name: 'Mr. Rashik Alam Chowdhury',
    role: 'Director',
    img: 'rashik.jpg',
    cell: '+88 01780 154949',
    email: 'info@convincebd.com',
  },
];

const COMPANIES = [
  { name: 'Convince Apparels Ltd.', icon: 'fa-shirt', text: 'Sweaters, cardigans, vests & knitwear', to: '/cal/contact' },
  { name: 'Convince Zipper & Accessories Ltd.', icon: 'fa-grip-lines-vertical', text: 'Zippers, tapes, cords & trims', to: '/cza/contact' },
  { name: 'Convince Dyeing Industries Ltd.', icon: 'fa-palette', text: 'Yarn, fabric & garment dyeing', to: '/cdl/contact' },
  { name: 'Convince Computer Ltd.', icon: 'fa-laptop-code', text: 'ERP, HR, payroll & custom software', to: '/ccl', email: CCL_CONTACT.email },
];

const INQUIRY_TYPES = [
  'General Inquiry',
  'Apparel Products',
  'Zipper & Accessories',
  'Dyeing Services',
  'Software Solutions',
  'Partnership / Business',
  'Careers',
];

const FAQS = [
  {
    q: 'How can I request a quotation?',
    a: 'Send us your product details, quantities and target delivery date using the form above or by email. Our merchandising team usually replies within one business day.',
  },
  {
    q: 'What is your minimum order quantity (MOQ)?',
    a: 'MOQ depends on the product, construction and colour requirements. Share your specifications and we will confirm the MOQ and the best options for your order.',
  },
  {
    q: 'Do you provide samples before bulk production?',
    a: 'Yes. We develop proto, fit and pre-production samples, lab dips and trim samples for approval before bulk production starts.',
  },
  {
    q: 'Can we visit your factories?',
    a: 'Of course. Buyers and partners are welcome to visit our facilities. Please contact us in advance so we can arrange a guided visit.',
  },
  {
    q: 'Can I book a demo of your ERP software?',
    a: 'Yes. Choose "Software Solutions" in the form or visit the Convince Computer Ltd. page, and our team will schedule a live demo for you.',
  },
];

const EMPTY_FORM = { name: '', email: '', phone: '', company: '', type: INQUIRY_TYPES[0], subject: '', message: '' };

const Contact = () => {
  useReveal();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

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

  // Form submit -> email draft (Gmail compose) shob details shoho new tab e open hoy
  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    const subject = `[${form.type}] ${form.subject}`;
    const lines = [`Name: ${form.name}`, `Email: ${form.email}`];
    if (form.phone.trim()) lines.push(`Phone: ${form.phone}`);
    if (form.company.trim()) lines.push(`Company: ${form.company}`);
    lines.push(`Inquiry Type: ${form.type}`, '', form.message);
    const body = lines.join('\n');

    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${INFO.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
    setForm(EMPTY_FORM);
  };

  const hero = (
    <section className="cg-hero ct-hero">
      <img className="cg-hero__bg" src={IMG('contact-hero.jpg')} alt="" aria-hidden="true" />
      <div className="cg-hero__shade" />
      <div className="cg-wrap cg-hero__inner">
        <ol className="cg-crumbs">
          <li><Link to="/">Home</Link></li>
          <li><i className="fas fa-chevron-right" /></li>
          <li>Contact Us</li>
        </ol>
        <span className="cg-eyebrow">Contact Us</span>
        <h1 className="cg-hero__title">Let&apos;s Start a <span>Conversation</span></h1>
        <p className="cg-hero__text">
          Sourcing, partnerships, software or careers. Tell us what you need and the right
          team at Convince Group will get back to you within one business day.
        </p>
        <div className="cg-hero__actions">
          <a href="#contact-form" className="cg-btn cg-btn--light">
            Send a Message <i className="fas fa-arrow-right" />
          </a>
          <a href={telHref(INFO.phones[0])} className="cg-btn cg-btn--ghost">
            <i className="fas fa-phone" /> Call Us
          </a>
        </div>
      </div>
    </section>
  );

  return (
    <Base hero={hero} flush>
      <div className="cg-page ct-page">
        {/* ---------- Quick contact cards ---------- */}
        <section className="ct-quick">
          <div className="cg-wrap">
            <div className="ct-quick__grid">
              <a href={telHref(INFO.phones[0])} className="ct-quick__card cg-reveal">
                <span className="ct-quick__icon"><i className="fas fa-phone" /></span>
                <span className="ct-quick__label">Call Us</span>
                <strong>+880 2 {INFO.phones[0]}</strong>
                <small>Sat – Thu, 9 AM – 6 PM</small>
              </a>
              <a href={`mailto:${INFO.email}`} className="ct-quick__card cg-reveal" style={{ '--cg-delay': '0.08s' }}>
                <span className="ct-quick__icon"><i className="fas fa-envelope" /></span>
                <span className="ct-quick__label">Email Us</span>
                <strong>{INFO.email}</strong>
                <small>Reply within 24 hours</small>
              </a>
              <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="ct-quick__card cg-reveal" style={{ '--cg-delay': '0.16s' }}>
                <span className="ct-quick__icon"><i className="fas fa-location-dot" /></span>
                <span className="ct-quick__label">Visit Us</span>
                <strong>Rupnagar, Mirpur</strong>
                <small>Dhaka-1216, Bangladesh</small>
              </a>
              <div className="ct-quick__card cg-reveal" style={{ '--cg-delay': '0.24s' }}>
                <span className="ct-quick__icon"><i className="fas fa-clock" /></span>
                <span className="ct-quick__label">Office Hours</span>
                <strong>9:00 AM – 6:00 PM</strong>
                <small>Saturday – Thursday</small>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Form + info ---------- */}
        <section className="cg-section ct-main" id="contact-form">
          <div className="cg-wrap ct-main__grid">
            <div className="ct-form-card cg-reveal">
              <span className="cg-eyebrow">Send a Message</span>
              <h2 className="cg-title">How can we help you?</h2>
              <p className="ct-form-card__lead">
                Fill in the form and we&apos;ll route your message to the right company and team.
              </p>

              {sent && (
                <div className="ct-alert" role="status">
                  <i className="fas fa-circle-check" />
                  <div>
                    <strong>Your message is ready to send.</strong>
                    <span>We opened an email draft in a new tab. Press &quot;Send&quot; there and our team will reply soon.</span>
                  </div>
                  <button type="button" onClick={() => setSent(false)} aria-label="Dismiss">
                    <i className="fas fa-xmark" />
                  </button>
                </div>
              )}

              <form className="ct-form" onSubmit={onSubmit} noValidate>
                <div className="ct-field">
                  <label htmlFor="ct-name">Full name <em>*</em></label>
                  <input id="ct-name" name="name" value={form.name} onChange={onChange} placeholder="John Smith" className={errors.name ? 'has-error' : ''} />
                  {errors.name && <small>{errors.name}</small>}
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-email">Email address <em>*</em></label>
                  <input id="ct-email" type="email" name="email" value={form.email} onChange={onChange} placeholder="you@company.com" className={errors.email ? 'has-error' : ''} />
                  {errors.email && <small>{errors.email}</small>}
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-phone">Phone</label>
                  <input id="ct-phone" type="tel" name="phone" value={form.phone} onChange={onChange} placeholder="+880 1XXX XXXXXX" />
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-company">Company</label>
                  <input id="ct-company" name="company" value={form.company} onChange={onChange} placeholder="Your company name" />
                </div>
                <div className="ct-field ct-field--full">
                  <label>Inquiry type</label>
                  <div className="ct-pills" role="radiogroup" aria-label="Inquiry type">
                    {INQUIRY_TYPES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        role="radio"
                        aria-checked={form.type === t}
                        className={`ct-pill ${form.type === t ? 'is-active' : ''}`}
                        onClick={() => setForm((f) => ({ ...f, type: t }))}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="ct-field ct-field--full">
                  <label htmlFor="ct-subject">Subject <em>*</em></label>
                  <input id="ct-subject" name="subject" value={form.subject} onChange={onChange} placeholder="What is your message about?" className={errors.subject ? 'has-error' : ''} />
                  {errors.subject && <small>{errors.subject}</small>}
                </div>
                <div className="ct-field ct-field--full">
                  <label htmlFor="ct-message">Message <em>*</em></label>
                  <textarea id="ct-message" name="message" rows="5" value={form.message} onChange={onChange} placeholder="Tell us about your requirements, quantities, timelines…" className={errors.message ? 'has-error' : ''} />
                  {errors.message && <small>{errors.message}</small>}
                </div>
                <div className="ct-form__foot ct-field--full">
                  <p><i className="fas fa-lock" /> Your information is kept confidential.</p>
                  <button type="submit" className="cg-btn cg-btn--dark">
                    Send Message <i className="fas fa-paper-plane" />
                  </button>
                </div>
              </form>
            </div>

            <aside className="ct-info cg-reveal" style={{ '--cg-delay': '0.12s' }}>
              <div className="ct-info__brand">
                <img src={IMG('cg.png')} alt="Convince Group" />
                <div>
                  <strong>Convince Group</strong>
                  <span>Head Office</span>
                </div>
              </div>

              <ul className="ct-info__list">
                <li>
                  <i className="fas fa-location-dot" />
                  <div>
                    <span>Address</span>
                    <p>{INFO.address}</p>
                  </div>
                </li>
                <li>
                  <i className="fas fa-phone" />
                  <div>
                    <span>Phone</span>
                    <div className="ct-info__phones">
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

              <div className="ct-info__hours">
                {INFO.hours.map((h) => (
                  <div key={h.day}>
                    <span>{h.day}</span>
                    <strong>{h.time}</strong>
                  </div>
                ))}
              </div>

              <div className="ct-info__social">
                <span>Follow us</span>
                <div>
                  <a href="https://www.facebook.com/profile.php?id=61596986434680" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
                  <a href="https://linkedin.com/company/convincegroup" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
                  <a href="https://twitter.com/convincegroup" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i className="fab fa-twitter" /></a>
                  <a href="https://instagram.com/convincegroup" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                  <a href="https://youtube.com/convincegroup" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube" /></a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ---------- Key people ---------- */}
        <section className="cg-section cg-section--alt">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">Key Contacts</span>
              <h2 className="cg-title">Talk directly to our leadership</h2>
            </div>
            <div className="ct-people">
              {PEOPLE.map((p, i) => (
                <article key={p.name} className="ct-person cg-reveal" style={{ '--cg-delay': `${i * 0.1}s` }}>
                  <div className="ct-person__img">
                    <img src={IMG(p.img)} alt={p.name} loading="lazy" />
                  </div>
                  <div className="ct-person__body">
                    <span className="ct-person__role">{p.role}</span>
                    <h3>{p.name}</h3>
                    <a href={`tel:${p.cell.replace(/\s/g, '')}`}><i className="fas fa-mobile-screen" /> {p.cell}</a>
                    <a href={`mailto:${p.email}`}><i className="fas fa-envelope" /> {p.email}</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Company directory ---------- */}
        <section className="cg-section">
          <div className="cg-wrap">
            <div className="cg-head cg-head--center cg-reveal">
              <span className="cg-eyebrow">Our Companies</span>
              <h2 className="cg-title">Reach a specific company</h2>
              <p className="cg-lead">Have a product-specific question? Contact the company directly.</p>
            </div>
            <div className="ct-companies">
              {COMPANIES.map((c, i) => (
                <Link key={c.name} to={c.to} className="ct-company cg-reveal" style={{ '--cg-delay': `${i * 0.08}s` }}>
                  <span className="ct-company__icon"><i className={`fas ${c.icon}`} /></span>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                  {c.email && <small><i className="fas fa-envelope" /> {c.email}</small>}
                  <span className="ct-company__go">Contact <i className="fas fa-arrow-right" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Map ---------- */}
        <section className="ct-map">
          <iframe
            src={MAP_EMBED}
            title="Convince Group head office location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="cg-wrap ct-map__wrap">
            <div className="ct-map__card cg-reveal">
              <span className="cg-eyebrow">Find Us</span>
              <h3>Convince Group Head Office</h3>
              <p>{INFO.address}</p>
              <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="cg-btn cg-btn--dark">
                Get Directions <i className="fas fa-diamond-turn-right" />
              </a>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="cg-section">
          <div className="cg-wrap ct-faq">
            <div className="ct-faq__intro cg-reveal">
              <span className="cg-eyebrow">FAQ</span>
              <h2 className="cg-title">Frequently asked questions</h2>
              <p className="cg-lead">Can&apos;t find what you are looking for? Our team is one message away.</p>
              <a href={`mailto:${INFO.email}`} className="cg-btn cg-btn--outline">
                Email Our Team <i className="fas fa-arrow-right" />
              </a>
            </div>
            <div className="ct-faq__list">
              {FAQS.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.q} className="cg-reveal" style={{ '--cg-delay': `${i * 0.06}s` }}>
                  <div className={`ct-faq__item ${open ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="ct-faq__q"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : i)}
                    >
                      <span>{f.q}</span>
                      <i className="fas fa-plus" />
                    </button>
                    <div className="ct-faq__a">
                      <div><p>{f.a}</p></div>
                    </div>
                  </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </Base>
  );
};

export default Contact;
