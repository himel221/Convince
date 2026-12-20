// dcontact.jsx - Convince Dyeing Industries contact page (shared ContactPage + dyeing text)
import React from 'react';
import Base3 from './base3.jsx';
import ContactPage from '../concern/ContactPage.jsx';

const CONFIG = {
  home: '/cdl',
  shortName: 'Convince Dyeing',
  subjectTag: 'Convince Dyeing',
  companyTitle: 'CONVINCE DYEING INDUSTRIES LTD.',
  heroSlides: ['contact-hero.jpg', 'blended-yarn-dyeing.webp', 'Dyeing1.jpg'],
  heroSentence: "Let's find the perfect shade for your next collection together",
  tagline: 'Leading Manufacturer & Exporter of Premium Dyeing Services',
  specialty: 'Excellence in Fabric Dyeing, Yarn Dyeing, Garment Dyeing & Finishing',
  ctaText: "Let's discuss how we can help with your textile dyeing and finishing needs",
  quote: {
    subject: 'Quote Request - Dyeing Services',
    body: 'Hello, I would like to request a quote for dyeing services:\n\nService Type (Fabric/Yarn/Garment): \nFiber Type: \nQuantity (KG/MTR): \nColor Requirements: \nSpecial Requirements: \n\nThank you!',
  },
  meeting: {
    subject: 'Schedule a Meeting - Dyeing Services',
    body: 'Hi, I would like to schedule a meeting to discuss dyeing requirements.\n\nPreferred Date: \nPreferred Time: \nMeeting Type (Online/In-person): \nTopics to discuss: \n\nBest regards,\n[Your Name]',
  },
};

const DyeingContact = () => <ContactPage Base={Base3} config={CONFIG} />;

export default DyeingContact;
