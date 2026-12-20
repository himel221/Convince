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
