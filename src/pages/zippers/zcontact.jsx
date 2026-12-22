// zcontact.jsx - Convince Zipper & Accessories contact page (shared ContactPage + zipper text)
import React from 'react';
import Base2 from './base2.jsx';
import ContactPage from '../concern/ContactPage.jsx';

const CONFIG = {
  home: '/cza',
  shortName: 'Convince Zipper',
  subjectTag: 'Convince Zipper',
  heroSlides: ['contact-hero.jpg', '1.jpg', '2.jpg'],
  heroSentence: "Let's put the finishing touch on your next order together",
  // Convince Group er hero design
  hero: {
    eyebrow: 'Contact  ·  Convince Zipper & Accessories',
    sentence: ["Let's put the finishing touch", 'on your next order together.'],
    lead: 'Tell us about your zipper and trims requirements and our team will get back to you.',
    actions: (
      <>
        <a href="#ac-form" className="cg-btn cg-btn--light">
          Send a Message <i className="fas fa-arrow-down" />
        </a>
        <a href="mailto:info@convincebd.com" className="cg-btn cg-btn--ghost">Email Us</a>
      </>
    ),
    tags: ['Mirpur, Dhaka', 'Sat – Thu', 'Reply within 24 hours'],
  },
  tagline: 'Leading Manufacturer & Exporter of Premium Apparel Products',
  specialty: 'Excellence in Nylon, Metal, Vislon Zipper & Garment Accessories',
  ctaText: "Let's discuss how we can help with your zipper manufacturing needs",
  quote: {
    subject: 'Quote Request',
    body: 'I would like to request a quote for zipper.',
  },
  meeting: {
    subject: 'Schedule Meeting',
    body: 'I would like to schedule a meeting.',
  },
};

const ZipperContact = () => <ContactPage Base={Base2} config={CONFIG} />;

export default ZipperContact;
