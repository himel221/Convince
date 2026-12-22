// dproducts.jsx - Convince Dyeing services (shared CatalogPage + dyeing data)
import React from 'react';
import { Link } from 'react-router-dom';
import Base3 from './base3.jsx';
import CatalogPage from '../concern/CatalogPage.jsx';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

const CATEGORIES = [
  {
    id: 'yarn',
    name: 'Yarn Dyeing',
    description: 'Premium yarn dyeing services for all fiber types',
    icon: 'fa-circle-dot',
    products: [
      { id: 1, name: 'Cotton Yarn Dyeing', code: 'YD-001', image: IMG('yarn.jpg'), description: 'High-quality cotton yarn dyeing with excellent color fastness and uniformity.', specifications: ['Fiber: 100% Cotton', 'Colors: 500+ shades', 'Batch Size: 50kg - 5000kg', 'Fastness: Grade 4-5'] },
      { id: 2, name: 'Polyester Yarn Dyeing', code: 'YD-002', image: IMG('polyester-yarn-dyeing.jpg'), description: 'Professional polyester yarn dyeing using high-temperature dispersion process.', specifications: ['Fiber: Polyester', 'Colors: All colors available', 'Batch Size: 100kg - 10000kg', 'Process: High-temperature'] },
      { id: 3, name: 'Blended Yarn Dyeing', code: 'YD-003', image: IMG('blended-yarn-dyeing.webp'), description: 'Expert dyeing for cotton-polyester and other blended yarns.', specifications: ['Fiber: CVC, PC blends', 'Custom colors', 'Batch Size: Customizable', 'Uniform dye uptake'] },
    ],
  },
  {
    id: 'fabric',
    name: 'Fabric Dyeing',
    description: 'Bulk fabric dyeing for woven and knit fabrics',
    icon: 'fa-scroll',
    products: [
      { id: 4, name: 'Cotton Fabric Dyeing', code: 'FD-004', image: IMG('cotton-fabric-dyeing.jpg'), description: 'Premium cotton fabric dyeing for all types of woven and knit cotton fabrics.', specifications: ['Fabric: 100% Cotton', 'Width: Up to 72"', 'Batch Size: 500-20000 meters', 'Color fastness: Grade 4+'] },
      { id: 5, name: 'Polyester Fabric Dyeing', code: 'FD-005', image: IMG('polyester-fabric-dyeing.webp'), description: 'Professional polyester fabric dyeing with excellent sublimation fastness.', specifications: ['Fabric: 100% Polyester', 'Width: Up to 80"', 'Batch Size: 500-15000 meters', 'Process: High-temperature'] },
      { id: 6, name: 'Blended Fabric Dyeing', code: 'FD-006', image: IMG('blended-fabric-dyeing.jpg'), description: 'Expert dyeing for cotton-polyester and other blended fabrics.', specifications: ['Fabric: CVC, TC blends', 'Custom colors', 'Batch Size: Customizable', 'Two-bath process available'] },
    ],
  },
  {
    id: 'garments',
    name: 'Garments Dyeing',
    description: 'Complete garment dyeing solutions',
    icon: 'fa-shirt',
    products: [
      { id: 7, name: 'Reactive Garments Dyeing', code: 'GD-007', image: IMG('reactivedyeing.jpg'), description: 'Premium reactive dyeing for cotton and cellulosic garments with excellent color fastness.', specifications: ['Garment Type: T-shirts, Polo, Hoodies', 'Colors: 300+ shades', 'Capacity: 500-10000 pcs/day', 'Fastness: Grade 4-5'] },
      { id: 8, name: 'Pigment Garments Dyeing', code: 'GD-008', image: IMG('pigment-dyeing.webp'), description: 'Versatile pigment dyeing for unique vintage and washed effects.', specifications: ['Garment Type: All garment types', 'Effects: Vintage, Washed', 'Soft hand feel', 'Eco-friendly process'] },
      { id: 9, name: 'Enzyme Wash Dyeing', code: 'GD-009', image: IMG('enzyme-wash.webp'), description: 'Special enzyme wash dyeing for soft hand feel and faded effects.', specifications: ['Garment Type: Denim, Casual wear', 'Effects: Faded, Worn look', 'Soft finish', 'Eco-friendly enzymes'] },
    ],
  },
  {
    id: 'specialty',
    name: 'Specialty Dyeing',
    description: 'Advanced dyeing techniques for special effects',
    icon: 'fa-palette',
    products: [
      { id: 10, name: 'Disperse Dyeing', code: 'SD-010', image: IMG('disperse-dyeing.webp'), description: 'High-quality disperse dyeing for polyester and synthetic materials.', specifications: ['Material: Polyester, Nylon', 'Temperature: 130°C', 'Excellent sublimation', 'Wide color range'] },
      { id: 11, name: 'Vat Dyeing', code: 'SD-011', image: IMG('vat-dyeing.webp'), description: 'Premium vat dyeing for excellent light and wash fastness.', specifications: ['Material: Cotton, Linen', 'Excellent fastness', 'Bright shades', 'UV resistant'] },
      { id: 12, name: 'Sulfur Dyeing', code: 'SD-012', image: IMG('Sulfur Dyeing.jpg'), description: 'Cost-effective sulfur dyeing for dark shades on cotton materials.', specifications: ['Material: Cotton', 'Dark shades', 'Good wash fastness', 'Cost-effective'] },
    ],
  },
];

const CAPABILITIES = [
  { icon: 'fa-industry', title: 'State-of-the-art Facility', text: 'Modern dyeing unit with advanced machinery and quality control systems', features: ['100,000+ sq ft', '50+ dyeing machines'] },
  { icon: 'fa-flask', title: 'Quality Testing Lab', text: 'In-house testing facility ensuring all dyed materials meet international standards', features: ['ISO Certified', 'OEKO-TEX Certified'] },
  { icon: 'fa-palette', title: 'Custom Color Matching', text: 'Expert color matching for any shade with consistent quality', features: ['1000+ colors', 'Pantone matching'] },
];

const STATS = [
  { icon: 'fa-gears', value: '50+', label: 'Dyeing Machines' },
  { icon: 'fa-weight-hanging', value: '50,000+', label: 'KG/Day Capacity' },
  { icon: 'fa-palette', value: '1000+', label: 'Color Shades' },
  { icon: 'fa-award', value: '25+', label: 'Years Experience' },
];

// Home page er service nam (FABRIC DYEING, YARN DYEING ...) -> category
const KEYWORDS = [
  ['YARN', 'yarn'], ['FABRIC', 'fabric'], ['GARMENT', 'garments'], ['REACTIVE', 'garments'],
  ['PIGMENT', 'garments'], ['DISPERSE', 'specialty'],
];

const CONFIG = {
  home: '/cdl',
  shortName: 'Convince Dyeing',
  contactPath: '/cdl/contact',
  heroSlides: ['disperse-dyeing.webp', 'Dyeing1.jpg', 'germents.jpg'],
  heroSentence: 'We dye yarn, fabric and garments with care for both colour and environment',
  // Convince Group er hero design
  hero: {
    eyebrow: 'Services  ·  Convince Dyeing Industries',
    sentence: ['Yarn, fabric and garment dyeing,', 'with care for colour and environment.'],
    lead: 'Browse our dyeing and finishing services, or request a quote for your next order.',
    actions: (
      <>
        <a href="#apr-catalogue" className="cg-btn cg-btn--light">
          Browse Services <i className="fas fa-arrow-down" />
        </a>
        <Link to="/cdl/contact" className="cg-btn cg-btn--ghost">Request a Quote</Link>
      </>
    ),
    tags: ['Yarn Dyeing', 'Fabric Dyeing', 'Garment Dyeing'],
  },
  categories: CATEGORIES,
  matchCategory: (name) => (KEYWORDS.find(([k]) => name.includes(k)) || [])[1] || null,
  capabilities: CAPABILITIES,
  stats: STATS,
  statsTitle: 'Dyeing Excellence',
  quoteDetails: ['Price per kg/yard', 'Minimum Order Quantity (MOQ)', 'Available colors/finishes', 'Delivery timeline', 'Quality certifications'],
  ctaTitle: 'Need Professional Dyeing Services?',
  ctaText: 'Contact our team for quotes, color matching, and technical specifications',
  inquiry: {
    subject: 'Dyeing Service Inquiry - Convince Group',
    body: `Dear Convince Dyeing Team,

I am interested in your professional dyeing services and would like to get more information.

Please contact me with details about:
- Service catalog
- Pricing structure
- Minimum Order Quantities
- Color matching capabilities
- Quality certifications (OEKO-TEX, etc.)

Looking forward to your response.

Best regards,
[Your Name]
[Your Company]
[Your Phone Number]`,
  },
};

const DyeingProducts = () => <CatalogPage Base={Base3} config={CONFIG} />;

export default DyeingProducts;
