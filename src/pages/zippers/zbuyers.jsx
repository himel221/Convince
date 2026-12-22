// zbuyers.jsx - Convince Zipper & Accessories buyers (shared BuyersPage + zipper data)
import React from 'react';
import { Link } from 'react-router-dom';
import Base2 from './base2.jsx';
import BuyersPage from '../concern/BuyersPage.jsx';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

export const BUYERS = [
  { id: 1, name: 'ATLAS', logo: IMG('ATLAS.png'), country: 'Spain', region: 'Europe', partnershipYear: '2015', description: 'Leading fashion retailer in Europe', products: 'Zippers, Elastic, Thread' },
  { id: 2, name: 'BONPRIX', logo: IMG('BONPRIX.png'), country: 'Sweden', region: 'Europe', partnershipYear: '2016', description: 'Scandinavian retail giant', products: 'Full range of accessories' },
  { id: 3, name: 'FIFTY FACTORY', logo: IMG('FIFTY FACTORY.jpg'), country: 'Japan', region: 'Asia', partnershipYear: '2018', description: 'Japanese manufacturing excellence', products: 'Metal Zippers, PVC Sheets' },
  { id: 4, name: 'LA REDOUTE', logo: IMG('la.png'), country: 'USA', region: 'North America', partnershipYear: '2014', description: 'American fashion house', products: 'Nylon Zippers, Elastic' },
  { id: 5, name: 'LONSDALE', logo: IMG('londsale.png'), country: 'USA', region: 'North America', partnershipYear: '2017', description: 'Sportswear brand', products: 'Vislon Zippers, Draw Cord' },
  { id: 6, name: 'SMYK', logo: IMG('smyk.png'), country: 'USA', region: 'North America', partnershipYear: '2019', description: 'Retail chain', products: 'Poly Bags, Thread' },
  { id: 7, name: 'SPRING FIELD', logo: IMG('springfield.jpg'), country: 'Germany', region: 'Europe', partnershipYear: '2013', description: 'German fashion brand', products: 'All zipper types' },
  { id: 8, name: 'SERGENT MAJOR', logo: IMG('sergentmajor.png'), country: 'USA', region: 'North America', partnershipYear: '2020', description: 'Apparel manufacturer', products: 'Tapes, Elastic, Zippers' },
];

const TESTIMONIALS = [
  { id: 1, name: 'Sarah Johnson', designation: 'Procurement Director', company: 'ATLAS', image: 'https://randomuser.me/api/portraits/women/1.jpg', text: 'Convince Zipper has been our trusted manufacturing partner for over a decade. Their attention to detail and commitment to quality is unmatched in the industry. They consistently deliver on time and exceed our expectations.', rating: 5, date: '2024-01-15' },
  { id: 2, name: 'Michael Chen', designation: 'Head of Production', company: 'SMYK', image: 'https://randomuser.me/api/portraits/men/2.jpg', text: "The level of professionalism and quality assurance at Convince Zipper exceeds our expectations. They're not just a vendor, but a true partner in our success. Their technical expertise is invaluable.", rating: 5, date: '2024-02-20' },
  { id: 3, name: 'David Miller', designation: 'Operations Manager', company: 'SPRING FIELD', image: 'https://randomuser.me/api/portraits/men/3.jpg', text: 'Working with Convince Zipper has transformed our supply chain. Their innovation and reliability are second to none. The quality of their products has helped us maintain our brand reputation.', rating: 4, date: '2024-01-10' },
  { id: 4, name: 'Emma Watson', designation: 'Sourcing Manager', company: 'SERGENT MAJOR', image: 'https://randomuser.me/api/portraits/women/4.jpg', text: 'Excellent communication and product quality. Convince Zipper understands our needs perfectly and always provides solutions that work for our fast-paced environment.', rating: 5, date: '2024-02-05' },
  { id: 5, name: 'James Wilson', designation: 'Supply Chain Director', company: 'LONSDALE', image: 'https://randomuser.me/api/portraits/men/5.jpg', text: 'A reliable partner with consistent quality. Their ability to handle large orders while maintaining quality standards is impressive. Highly recommended!', rating: 5, date: '2024-01-28' },
  { id: 6, name: 'Lisa Anderson', designation: 'Quality Assurance Head', company: 'LA REDOUTE', image: 'https://randomuser.me/api/portraits/women/6.jpg', text: 'The best in the business! Their commitment to quality control and international standards makes them our preferred supplier for critical components.', rating: 5, date: '2024-02-12' },
];

const STATS = [
  { value: '8+', label: 'Global Buyers', icon: 'fa-earth-europe' },
  { value: '25+', label: 'Countries Served', icon: 'fa-location-dot' },
  { value: '25+', label: 'Years of Trust', icon: 'fa-award' },
  { value: '99%', label: 'Client Satisfaction', icon: 'fa-face-smile' },
  { value: '100%', label: 'Quality Compliance', icon: 'fa-circle-check' },
];

const BENEFITS = [
  { icon: 'fa-industry', title: 'State-of-the-art Manufacturing', text: 'Modern facilities with advanced machinery ensuring consistent quality and timely delivery' },
  { icon: 'fa-microscope', title: 'Quality Assurance', text: 'Rigorous quality control at every stage, meeting international standards' },
  { icon: 'fa-lightbulb', title: 'Innovation & R&D', text: 'Continuous investment in research and development for better products' },
  { icon: 'fa-leaf', title: 'Sustainable Practices', text: 'Environmentally responsible manufacturing processes' },
];

const CONFIG = {
  home: '/cza',
  shortName: 'Convince Zipper',
  heroSlides: ['2.jpg', '1.jpg', 'metal zippers.jpg'],
  heroSentence: "We are proud to supply the trims behind the world's favourite fashion brands",
  // Convince Group er hero design
  hero: {
    eyebrow: 'Our Buyers  ·  Convince Zipper & Accessories',
    sentence: ['The trims behind', "the world's favourite brands."],
    lead: 'We supply zippers and accessories to fashion brands across Europe, North America and Asia.',
    actions: (
      <>
        <a href="#abr-partners" className="cg-btn cg-btn--light">
          Our Partners <i className="fas fa-arrow-down" />
        </a>
        <Link to="/cza/contact" className="cg-btn cg-btn--ghost">Become a Buyer</Link>
      </>
    ),
    tags: ['Europe', 'North America', 'Asia'],
  },
  buyers: BUYERS,
  regions: ['all', 'Europe', 'North America', 'Asia'],
  stats: STATS,
  testimonials: TESTIMONIALS,
  benefits: BENEFITS,
  whyImage: IMG('metal zippers.jpg'),
  whyText: 'Join our growing family of satisfied buyers and experience the Convince Zipper difference.',
  ctaText: 'Join our growing family of satisfied buyers and experience the Convince Zipper difference',
  quoteUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=info@convincebd.com&su=Quote%20Request&body=Hello,%20I%20would%20like%20to%20request%20a%20quote%20for:%0A%0AProduct:%20%0AQuantity:%20%0ARequirements:%20',
  salesUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=info@convincebd.com&su=Sales%20Inquiry&body=Hi,%20I'm%20interested%20in%20your%20products.%20Please%20contact%20me%20about:%0A%0A%0ABest%20regards,%0A%5BYour%20Name%5D",
};

const Buyers = () => <BuyersPage Base={Base2} config={CONFIG} />;

export default Buyers;
