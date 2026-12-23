// acontact.jsx - Convince Apparels contact page (shared ContactPage + apparels text)
import React from 'react';
import Base from './base1.jsx';
import ContactPage from '../concern/ContactPage.jsx';

const CONFIG = {
  home: '/cal',
  shortName: 'Convince Apparels',
  subjectTag: 'Convince Apparels',
  heroSlides: ['contact-hero.jpg'],
  heroSentence: "Let's create your next knitwear collection together",
  // Convince Group er hero design
  hero: {
    eyebrow: 'Contact  ·  Convince Apparels',
    sentence: ["Let's create your next", 'knitwear collection together.'],
    lead: 'Our merchandising team replies within one business day.',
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
  tagline: 'Export knitwear manufacturer',
  specialty: 'Sweaters · Cardigans · Pullovers · Vests',
  ctaText: 'Share your requirements and we will get back to you.',
  quote: {
    subject: 'Quote Request - Apparels',
    body: 'Hello, I would like to request a quote for apparel products:\n\nProduct Type: \nQuantity: \nSize/Color: \nSpecial Requirements: \n\nThank you!',
  },
  meeting: {
    subject: 'Schedule a Meeting - Apparels',
    body: 'Hi, I would like to schedule a meeting to discuss apparel requirements.\n\nPreferred Date: \nPreferred Time: \nMeeting Type (Online/In-person): \nTopics to discuss: \n\nBest regards,\n[Your Name]',
  },
};

const Contact = () => <ContactPage Base={Base} config={CONFIG} />;

export default Contact;
