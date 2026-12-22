// aproducts.jsx - Convince Apparels products (shared CatalogPage + apparels data)
import React from 'react';
import { Link } from 'react-router-dom';
import Base from './base1.jsx';
import CatalogPage from '../concern/CatalogPage.jsx';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

const CATEGORIES = [
  {
    id: 'sweaters',
    name: 'Sweaters',
    description: 'Premium quality sweaters for all seasons',
    icon: 'fa-shirt',
    products: [
      { id: 1, name: 'Classic Crew Neck', code: 'SW-001', image: IMG('crewneck.jpg'), description: 'Timeless crew neck sweater made from premium cotton blend for everyday comfort.', specifications: ['Fabric: Cotton-Polyester Blend', 'Sizes: S-XXL', 'Colors: 10+ options', 'Weight: 280 GSM'] },
      { id: 2, name: 'V-Neck Pullover', code: 'SW-002', image: IMG('vneck.jpg'), description: 'Elegant V-neck pullover perfect for casual and semi-formal occasions.', specifications: ['Fabric: Merino Wool Blend', 'Sizes: S-XXL', 'Colors: 8+ options', 'Weight: 260 GSM'] },
      { id: 3, name: 'Cardigan', code: 'SW-003', image: IMG('cardigan.jpg'), description: 'Versatile cardigan with button closure, ideal for layering.', specifications: ['Fabric: Acrylic-Wool Blend', 'Sizes: S-XXL', 'Colors: 12+ options', 'Features: Button closure'] },
      { id: 6, name: 'Button Sweater', code: 'SW-006', image: IMG('Buttonsweater.jpg'), description: 'Classic sweater with button closure for a sophisticated look.', specifications: ['Fabric: 80% Cotton, 20% Polyester', 'Sizes: S-XXL', 'Colors: 12+ options', 'Weight: 300 GSM'] },
      { id: 7, name: 'Fair Isle Sweater', code: 'SW-007', image: IMG('Fairsweater.jpg'), description: 'Traditional Fair Isle patterned sweater with colorful designs.', specifications: ['Fabric: 100% Cotton', 'Sizes: S-XXL', 'Colors: 10+ options', 'Weight: 280 GSM'] },
      { id: 8, name: 'Versatile Sweater', code: 'SW-008', image: IMG('VersatileSweater.jpg'), description: 'Versatile sweater suitable for both casual and formal occasions.', specifications: ['Fabric: 100% Cotton', 'Sizes: S-XXL', 'Colors: 10+ options', 'Weight: 280 GSM'] },
      { id: 9, name: 'Striped Pattern Sweater', code: 'SW-009', image: IMG('StripedSweater.jpg'), description: 'Stylish striped pattern sweater for a trendy look.', specifications: ['Fabric: 100% Cotton', 'Sizes: S-XXL', 'Colors: 10+ options', 'Weight: 280 GSM'] },
    ],
  },
  {
    id: 'vests',
    name: 'Vests',
    description: 'Stylish and functional vests',
    icon: 'fa-user-tie',
    products: [
      { id: 4, name: 'Waistcoat Vest', code: 'VS-004', image: IMG('Waistcoat.jpg'), description: 'Elegant waistcoat vest perfect for formal and semi-formal occasions.', specifications: ['Fabric: Polyester Blend', 'Sizes: S-XXL', 'Colors: 6+ options', 'Features: Button closure'] },
      { id: 5, name: 'Knit Vest', code: 'VS-005', image: IMG('KnitVests.jpg'), description: 'Comfortable knit vest with classic pattern for a sophisticated look.', specifications: ['Fabric: Acrylic Blend', 'Sizes: S-XXL', 'Colors: 5+ options', 'Features: V-neck design'] },
    ],
  },
  {
    id: 'knitwear',
    name: 'Knitwear',
    description: 'Fine knitwear collection',
    icon: 'fa-mitten',
    products: [
      { id: 12, name: 'Fine Gauge Knit', code: 'KW-012', image: IMG('fineknit.jpg'), description: 'Elegant fine gauge knit sweater with intricate pattern details.', specifications: ['Fabric: 100% Merino Wool', 'Sizes: S-XXL', 'Colors: 10+ options', 'Gauge: 12gg'] },
      { id: 13, name: 'Chunky Knit', code: 'KW-013', image: IMG('chunkyknit.jpg'), description: 'Heavyweight chunky knit sweater for maximum warmth and style.', specifications: ['Fabric: Acrylic Blend', 'Sizes: S-XXL', 'Colors: 8+ options', 'Gauge: 3gg'] },
      { id: 14, name: 'Cable Knit', code: 'KW-014', image: IMG('cableknit.jpg'), description: 'Classic cable knit sweater with timeless design elements.', specifications: ['Fabric: Cotton-Acrylic Blend', 'Sizes: S-XXL', 'Colors: 6+ options', 'Pattern: Cable design'] },
    ],
  },
];

const CAPABILITIES = [
  { icon: 'fa-industry', title: 'State-of-the-art Facility', text: 'Modern manufacturing unit with advanced machinery and quality control systems', features: ['50,000+ sq ft', '200+ knitting machines'] },
  { icon: 'fa-flask', title: 'Quality Testing Lab', text: 'In-house testing facility ensuring all products meet international standards', features: ['ISO Certified', '100+ tests daily'] },
  { icon: 'fa-palette', title: 'Custom Solutions', text: 'Custom colors, sizes, and designs to meet your unique requirements', features: ['Any color', 'Any size'] },
];

const STATS = [
  { icon: 'fa-gears', value: '200+', label: 'Knitting Machines' },
  { icon: 'fa-shirt', value: '4,400+', label: 'Pieces/Day' },
  { icon: 'fa-calendar-days', value: '132K+', label: 'Pieces/Month' },
  { icon: 'fa-earth-europe', value: '8+', label: 'Global Partners' },
];

const CONFIG = {
  home: '/cal',
  shortName: 'Convince Apparels',
  contactPath: '/cal/contact',
  heroSlides: ['appreal.jpg', 'pullovers.jpg', 'sweater2.jpg'],
  heroSentence: 'We craft sweaters, vests and knitwear that carry comfort into every season',
  // Convince Group er hero design
  hero: {
    eyebrow: 'Products  ·  Convince Apparels',
    sentence: ['Sweaters, vests and knitwear,', 'crafted for every season.'],
    lead: 'Browse our full apparel range, or request a quote for your next collection.',
    actions: (
      <>
        <a href="#apr-catalogue" className="cg-btn cg-btn--light">
          Browse Catalogue <i className="fas fa-arrow-down" />
        </a>
        <Link to="/cal/contact" className="cg-btn cg-btn--ghost">Request a Quote</Link>
      </>
    ),
    tags: ['Sweaters', 'Vests', 'Knitwear'],
  },
  categories: CATEGORIES,
  // Home page er product nam -> category
  matchCategory: (name) => {
    if (name.includes('VEST') || name.includes('WAISTCOAT')) return 'vests';
    if (name.includes('SWEATER') || name.includes('PULLOVER')) return 'sweaters';
    return null;
  },
  capabilities: CAPABILITIES,
  stats: STATS,
  statsTitle: 'Production Excellence',
  ctaTitle: 'Ready to Source Premium Apparel?',
  ctaText: 'Contact our sales team for quotes, samples, and technical specifications',
  inquiry: {
    subject: 'Product Inquiry - Convince Apparels',
    body: `Dear Convince Apparels Team,

I am interested in your apparel products and would like to get more information.

Please contact me with details about:
- Product catalog
- Pricing
- Minimum Order Quantities
- Sample policy

Looking forward to your response.

Best regards,
[Your Name]
[Your Company]
[Your Phone Number]`,
  },
};

const ApparelsProducts = () => <CatalogPage Base={Base} config={CONFIG} />;

export default ApparelsProducts;
