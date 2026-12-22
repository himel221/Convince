// dbuyers.jsx - Convince Dyeing buyers (shared BuyersPage + dyeing data)
import React from 'react';
import { Link } from 'react-router-dom';
import Base3 from './base3.jsx';
import BuyersPage from '../concern/BuyersPage.jsx';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;
const EMAIL = 'info@convincebd.com';

const gmail = (subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const BUYERS = [
  { id: 1, name: 'LERROS', logo: IMG('lerros.jpg'), country: 'Germany', region: 'Europe', partnershipYear: '2015', description: 'Leading fashion retailer in Europe specializing in casual wear' },
  { id: 2, name: 'OVS', logo: IMG('ovs.png'), country: 'Italy', region: 'Europe', partnershipYear: '2016', description: 'Italian retail giant with extensive fashion portfolio' },
  { id: 3, name: "O'STIN", logo: IMG('ostin.jpg'), country: 'Russia', region: 'Europe', partnershipYear: '2018', description: 'Russian fashion manufacturing excellence' },
  { id: 4, name: 'GLORIA JEANS', logo: IMG('gj.png'), country: 'Russia', region: 'Europe', partnershipYear: '2014', description: 'Denim and casual wear specialist' },
  { id: 5, name: 'JEANS FRITZ', logo: IMG('jf.png'), country: 'Germany', region: 'Europe', partnershipYear: '2017', description: 'German sportswear and denim brand' },
  { id: 6, name: 'NEW LOOK', logo: IMG('newllok.jpg'), country: 'UK', region: 'Europe', partnershipYear: '2019', description: 'British fashion retail chain' },
  { id: 7, name: 'NEXT', logo: IMG('next.png'), country: 'UK', region: 'Europe', partnershipYear: '2013', description: 'Premium British fashion retailer' },
  { id: 8, name: 'OXBOW', logo: IMG('oxbow.jpg'), country: 'France', region: 'Europe', partnershipYear: '2020', description: 'French surf and lifestyle brand' },
  { id: 9, name: 'MANGO', logo: IMG('mango.webp'), country: 'Spain', region: 'Europe', partnershipYear: '2012', description: 'Spanish fashion giant' },
];

const TESTIMONIALS = [
  { id: 1, name: 'Maria Garcia', designation: 'Quality Director', company: 'MANGO', text: 'Convince Dyeing has exceptional color matching capabilities. Their consistency and quality control are unmatched in the industry.', rating: 5, date: '2024-01-15' },
  { id: 2, name: 'James Wilson', designation: 'Sourcing Manager', company: 'NEXT', text: 'Their eco-friendly dyeing process and commitment to sustainability align perfectly with our brand values.', rating: 5, date: '2024-02-20' },
  { id: 3, name: 'Sophie Martin', designation: 'Production Head', company: 'OXBOW', text: 'The advanced technology and technical expertise at Convince Dyeing ensures perfect results every time.', rating: 5, date: '2024-01-10' },
  { id: 4, name: 'Hans Schmidt', designation: 'Supply Chain Director', company: 'LERROS', text: "Convince Dyeing's attention to detail and quality consistency has made them our preferred partner.", rating: 5, date: '2024-02-05' },
  { id: 5, name: 'Elena Volkov', designation: 'Sustainability Head', company: "O'STIN", text: 'Their commitment to eco-friendly dyeing processes and chemical management is commendable.', rating: 5, date: '2024-01-28' },
  { id: 6, name: 'Marco Rossi', designation: 'Technical Director', company: 'OVS', text: 'The technical expertise at Convince Dyeing is world-class. Their color matching is impressive.', rating: 5, date: '2024-02-12' },
];

const STATS = [
  { value: '9+', label: 'Global Buyers', icon: 'fa-earth-europe' },
  { value: '8+', label: 'Countries Served', icon: 'fa-location-dot' },
  { value: '20+', label: 'Years of Trust', icon: 'fa-award' },
  { value: '99%', label: 'Client Satisfaction', icon: 'fa-face-smile' },
  { value: '100%', label: 'Quality Compliance', icon: 'fa-circle-check' },
];

const BENEFITS = [
  { icon: 'fa-industry', title: 'State-of-the-art Facility', text: 'Modern dyeing facility with advanced German and Japanese machinery ensuring consistent quality' },
  { icon: 'fa-microscope', title: 'Quality Assurance', text: 'Rigorous quality control at every stage, meeting international standards like ISO, OEKO-TEX' },
  { icon: 'fa-leaf', title: 'Sustainable Practices', text: 'Eco-friendly dyeing processes with advanced ETP and chemical management systems' },
  { icon: 'fa-palette', title: 'Expert Color Matching', text: 'Professional color matching lab with spectrophotometer and experienced colorists' },
];

const CONTACT_URL = gmail(
  'Dyeing Service Inquiry - Convince Group',
  `Dear Convince Dyeing Team,

I am interested in your professional dyeing services and would like to get more information.

Please contact me with details about:
- Service catalog
- Pricing structure
- Minimum Order Quantities
- Color matching capabilities

Looking forward to your response.

Best regards,
[Your Name]
[Your Company]
[Your Phone Number]`
);

// Protita buyer card er "Request Quote" -> partnership inquiry email
const partnershipUrl = (buyerName) =>
  gmail(
    `Partnership Inquiry - ${buyerName}`,
    `Dear Convince Dyeing Team,

I represent ${buyerName} and would like to explore potential partnership opportunities for textile dyeing services.

Please contact me to discuss:
- Dyeing requirements
- Capacity planning
- Technical specifications
- Commercial terms

Looking forward to your response.

Best regards,
[Your Name]
[Your Designation]
[Your Phone Number]`
  );

const CONFIG = {
  home: '/cdl',
  shortName: 'Convince Dyeing',
  heroSlides: ['blended-yarn-dyeing.webp', 'Dyeing1.jpg', 'disperse-dyeing.webp'],
  heroSentence: 'We are proud to colour the collections of leading global fashion brands',
  // Convince Group er hero design
  hero: {
    eyebrow: 'Our Buyers  ·  Convince Dyeing Industries',
    sentence: ['Colouring the collections', 'of leading fashion brands.'],
    lead: 'We are proud to dye for some of the most trusted fashion brands in Europe and beyond.',
    actions: (
      <>
        <a href="#abr-partners" className="cg-btn cg-btn--light">
          Our Partners <i className="fas fa-arrow-down" />
        </a>
        <Link to="/cdl/contact" className="cg-btn cg-btn--ghost">Become a Buyer</Link>
      </>
    ),
    tags: ['United Kingdom', 'Germany', 'Italy', 'Spain'],
  },
  buyers: BUYERS,
  regions: ['all', 'Europe'],
  stats: STATS,
  testimonials: TESTIMONIALS,
  benefits: BENEFITS,
  buyerInquiry: partnershipUrl,
  whyImage: IMG('Dyeing1.jpg'),
  whyText: 'Join our growing family of satisfied dyeing buyers and experience the Convince Dyeing difference.',
  ctaTitle: 'Ready to Partner With Us?',
  ctaText: 'Join our growing family of satisfied dyeing buyers and experience the Convince Dyeing difference',
  quoteUrl: CONTACT_URL,
  salesUrl: CONTACT_URL,
};

const DyeingBuyers = () => <BuyersPage Base={Base3} config={CONFIG} />;

export default DyeingBuyers;
