// abuyers.jsx - Convince Apparels buyers (shared BuyersPage + apparels data)
import React from 'react';
import { Link } from 'react-router-dom';
import Base from './base1.jsx';
import BuyersPage from '../concern/BuyersPage.jsx';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

export const BUYERS = [
  { id: 1, name: 'LERROS', logo: IMG('lerros.jpg'), country: 'Germany', region: 'Europe', partnershipYear: '2015', description: 'Leading fashion retailer in Europe specializing in casual wear', products: 'Sweaters, Vests, Knitwear' },
  { id: 2, name: 'OVS', logo: IMG('ovs.png'), country: 'Italy', region: 'Europe', partnershipYear: '2016', description: 'Italian retail giant with extensive fashion portfolio', products: 'Full range of apparel' },
  { id: 3, name: "O'STIN", logo: IMG('ostin.jpg'), country: 'Russia', region: 'Europe', partnershipYear: '2018', description: 'Russian fashion manufacturing excellence', products: 'Sweaters, Cardigans, Ponchos' },
  { id: 4, name: 'GLORIA JEANS', logo: IMG('gj.png'), country: 'Russia', region: 'Europe', partnershipYear: '2014', description: 'Denim and casual wear specialist', products: 'Sweatshirts, Knitwear' },
  { id: 5, name: 'JEANS FRITZ', logo: IMG('jf.png'), country: 'Germany', region: 'Europe', partnershipYear: '2017', description: 'German sportswear and denim brand', products: 'Sweatshirts, Hoodies, Vests' },
  { id: 6, name: 'NEW LOOK', logo: IMG('newllok.jpg'), country: 'UK', region: 'Europe', partnershipYear: '2019', description: 'British fashion retail chain', products: 'Full apparel collection' },
  { id: 7, name: 'NEXT', logo: IMG('next.png'), country: 'UK', region: 'Europe', partnershipYear: '2013', description: 'Premium British fashion retailer', products: 'Knitwear, Sweaters, Cardigans' },
  { id: 8, name: 'OXBOW', logo: IMG('oxbow.jpg'), country: 'France', region: 'Europe', partnershipYear: '2020', description: 'French surf and lifestyle brand', products: 'Sweatshirts, Hoodies, Vests' },
  { id: 9, name: 'MANGO', logo: IMG('mango.webp'), country: 'Spain', region: 'Europe', partnershipYear: '2012', description: 'Spanish fashion giant', products: 'Full apparel range' },
];

const TESTIMONIALS = [
  { id: 1, name: 'Sarah Johnson', designation: 'Procurement Director', company: 'LERROS', image: 'https://randomuser.me/api/portraits/women/1.jpg', text: 'A trusted partner for over a decade, with quality and delivery we can rely on.', rating: 5, date: '2024-01-15' },
  { id: 2, name: 'Michael Chen', designation: 'Head of Production', company: 'NEW LOOK', image: 'https://randomuser.me/api/portraits/men/2.jpg', text: 'Professional, quality-driven and a true partner in our success.', rating: 5, date: '2024-02-20' },
  { id: 3, name: 'David Miller', designation: 'Operations Manager', company: 'NEXT', image: 'https://randomuser.me/api/portraits/men/3.jpg', text: 'Reliable, innovative and consistently high in quality.', rating: 5, date: '2024-01-10' },
  { id: 4, name: 'Emma Watson', designation: 'Sourcing Manager', company: 'OXBOW', image: 'https://randomuser.me/api/portraits/women/4.jpg', text: 'Clear communication and excellent product quality.', rating: 5, date: '2024-02-05' },
  { id: 5, name: 'James Wilson', designation: 'Supply Chain Director', company: 'MANGO', image: 'https://randomuser.me/api/portraits/men/5.jpg', text: 'Consistent quality, even on large knitwear orders.', rating: 5, date: '2024-01-28' },
  { id: 6, name: 'Lisa Anderson', designation: 'Quality Assurance Head', company: 'GLORIA JEANS', image: 'https://randomuser.me/api/portraits/women/6.jpg', text: 'Our preferred supplier for sweaters, vests and knitwear.', rating: 5, date: '2024-02-12' },
];

const STATS = [
  { value: '15+', label: 'Global Buyers', icon: 'fa-earth-europe' },
  { value: '10+', label: 'Countries Served', icon: 'fa-location-dot' },
  { value: '25+', label: 'Years of Trust', icon: 'fa-award' },
  { value: '99%', label: 'Client Satisfaction', icon: 'fa-face-smile' },
  { value: '100%', label: 'Quality Compliance', icon: 'fa-circle-check' },
];

const BENEFITS = [
  { icon: 'fa-industry', title: 'Modern Manufacturing', text: '200+ knitting machines for consistent, on-time output.' },
  { icon: 'fa-microscope', title: 'Quality Assurance', text: 'Checked at every stage to international standards.' },
  { icon: 'fa-lightbulb', title: 'Product Development', text: 'Ongoing R&D for better knitwear.' },
  { icon: 'fa-leaf', title: 'Responsible Production', text: 'Certified recycled and organic material options.' },
];

const QUOTE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=info@convincebd.com&su=Quote%20Request%20-%20Apparels&body=Hello,%20I%20would%20like%20to%20request%20a%20quote%20for%20apparel%20products:%0A%0AProduct%20Type:%20%0AQuantity:%20%0ASize/Color:%20%0ASpecial%20Requirements:%20%0A%0AThank%20you!';
const SALES_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=info@convincebd.com&su=Sales%20Inquiry%20-%20Apparels&body=Hi,%20I'm%20interested%20in%20your%20apparel%20products.%20Please%20contact%20me%20about:%0A%0A%0ABest%20regards,%0A%5BYour%20Name%5D";

const CONFIG = {
  home: '/cal',
  shortName: 'Convince Apparels',
  heroSlides: ['tshirt2.jpg', 'pullovers.jpg', 'appreal.jpg'],
  heroSentence: "We are proud to knit for some of the world's most trusted fashion brands",
  // Convince Group er hero design
  hero: {
    eyebrow: 'Our Buyers  ·  Convince Apparels',
    sentence: ['Trusted by leading', 'fashion brands worldwide.'],
    lead: 'Knitting for trusted fashion brands across Europe.',
    actions: (
      <>
        <a href="#abr-partners" className="cg-btn cg-btn--light">
          Our Partners <i className="fas fa-arrow-down" />
        </a>
        <Link to="/cal/contact" className="cg-btn cg-btn--ghost">Become a Buyer</Link>
      </>
    ),
    tags: ['United Kingdom', 'Germany', 'Italy', 'Spain'],
  },
  buyers: BUYERS,
  regions: ['all', 'Europe'],
  stats: STATS,
  testimonials: TESTIMONIALS,
  benefits: BENEFITS,
  whyImage: IMG('sweater2.jpg'),
  whyText: 'Reliable quality, capacity and delivery for every season.',
  ctaText: 'Talk to our team about your next collection.',
  quoteUrl: QUOTE_URL,
  salesUrl: SALES_URL,
};

const ApparelsBuyers = () => <BuyersPage Base={Base} config={CONFIG} />;

export default ApparelsBuyers;
