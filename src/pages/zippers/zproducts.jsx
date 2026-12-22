// zproducts.jsx - Convince Zipper & Accessories products (shared CatalogPage + zipper data)
import React from 'react';
import { Link } from 'react-router-dom';
import Base2 from './base2.jsx';
import CatalogPage from '../concern/CatalogPage.jsx';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

const CATEGORIES = [
  {
    id: 'zipper',
    name: 'Zipper Products',
    description: 'High-quality zippers for all types of garments',
    icon: 'fa-grip-lines-vertical',
    products: [
      { id: 1, name: 'Nylon Zipper', code: 'NZ-001', image: IMG('nylon.jpg'), description: 'Smooth and durable nylon zippers ideal for lightweight garments, jackets, and bags.', specifications: ['Size: #3 to #10', 'Colors: Available in all colors', 'Length: Customizable', 'Material: Premium Nylon'] },
      { id: 2, name: 'Vislon Zipper', code: 'VZ-002', image: IMG('zipper.jpg'), description: 'Heavy-duty plastic zippers perfect for outdoor wear, luggage, and industrial applications.', specifications: ['Size: #5 to #15', 'Colors: 20+ standard colors', 'Length: Customizable', 'Material: Engineered Plastic'] },
      { id: 3, name: 'Metal Zipper', code: 'MZ-003', image: IMG('metal.jpg'), description: 'Premium metal zippers for denim, leather goods, and high-end fashion items.', specifications: ['Size: #3 to #10', 'Finishes: Brass, Copper, Nickel', 'Length: Customizable', 'Material: Zinc/Copper Alloy'] },
    ],
  },
  {
    id: 'elastic',
    name: 'Elastic Products',
    description: 'Premium elastic bands for various applications',
    icon: 'fa-arrows-left-right',
    products: [
      { id: 4, name: 'Elastic Band', code: 'EB-004', image: IMG('elastic.jpg'), description: 'High-quality elastic bands for waistbands, cuffs, and sportswear applications.', specifications: ['Width: 1/4" to 4"', 'Colors: White, Black, Beige', 'Length: 100 yards/roll', 'Material: Natural Rubber/Polyester'] },
    ],
  },
  {
    id: 'tape',
    name: 'Tape Products',
    description: 'Specialized tapes for garment manufacturing',
    icon: 'fa-tape',
    products: [
      { id: 5, name: 'Gum Tape', code: 'GT-005', image: IMG('tap.jpg'), description: 'Adhesive gum tape for temporary bonding and garment assembly.', specifications: ['Width: 1/2" to 2"', 'Length: 50 yards/roll', 'Color: Beige', 'Adhesive: Strong temporary bond'] },
      { id: 6, name: 'Twill Tape', code: 'TT-006', image: IMG('twill.jpg'), description: 'Durable twill tape for reinforcement, drawstrings, and trim applications.', specifications: ['Width: 1/4" to 1"', 'Colors: Multiple options', 'Length: 50 yards/roll', 'Material: Cotton/Polyester blend'] },
    ],
  },
  {
    id: 'cord',
    name: 'Cord Products',
    description: 'Quality cords for drawstrings and accessories',
    icon: 'fa-link',
    products: [
      { id: 7, name: 'Draw String', code: 'DS-007', image: IMG('Draw.jpg'), description: 'Round and flat drawstrings for hoodies, bags, and waistbands.', specifications: ['Diameter: 2mm to 6mm', 'Colors: All colors available', 'Length: Customizable', 'Material: Polyester/Cotton'] },
      { id: 8, name: 'Draw Cord', code: 'DC-008', image: IMG('drawcord.jpeg'), description: 'Heavy-duty draw cords for outdoor gear, backpacks, and sportswear.', specifications: ['Diameter: 3mm to 8mm', 'Colors: Standard colors', 'Length: Customizable', 'Material: Nylon/Polyester'] },
    ],
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Complete range of garment accessories',
    icon: 'fa-box-open',
    products: [
      { id: 9, name: 'Interlining', code: 'IL-009', image: IMG('interlining.webp'), description: 'High-quality interlining for collar, cuff, and garment structure reinforcement.', specifications: ['Weight: 30g to 150g', 'Width: 36" to 60"', 'Type: Woven/Non-woven', 'Finish: Fusible/Non-fusible'] },
      { id: 10, name: 'PVC Sheet', code: 'PS-010', image: IMG('pvc.jpg'), description: 'Flexible PVC sheets for bags, rainwear, and industrial applications.', specifications: ['Thickness: 0.3mm to 2mm', 'Width: 54"', 'Colors: Clear and colors', 'Finish: Glossy/Matte'] },
      { id: 11, name: 'Poly Bag', code: 'PB-011', image: IMG('polybag.webp'), description: 'Custom poly bags for garment packaging and protection.', specifications: ['Size: Custom sizes', 'Thickness: 40 to 200 microns', 'Type: Clear/Printed', 'Features: Resealable options'] },
      { id: 12, name: 'Sewing Thread', code: 'ST-012', image: IMG('thread.jpg'), description: 'Premium quality sewing thread for all types of garments.', specifications: ['Count: 20/2 to 60/3', 'Colors: All colors', 'Length: 5000m/cone', 'Material: Polyester/Cotton'] },
    ],
  },
];

const CAPABILITIES = [
  { icon: 'fa-industry', title: 'State-of-the-art Facility', text: 'Modern manufacturing unit with advanced machinery and quality control systems', features: ['50,000+ sq ft', 'Automated systems'] },
  { icon: 'fa-flask', title: 'Quality Testing Lab', text: 'In-house testing facility ensuring all products meet international standards', features: ['ISO Certified', '100+ tests daily'] },
  { icon: 'fa-palette', title: 'Custom Solutions', text: 'Custom colors, sizes, and specifications to meet your unique requirements', features: ['Any color', 'Any size'] },
];

// Home page er product nam (NYLON, METAL ZIPPER, GUM TAPE ...) -> category
const KEYWORDS = [
  ['NYLON', 'zipper'], ['VISLON', 'zipper'], ['METAL', 'zipper'],
  ['ELASTIC', 'elastic'], ['TAPE', 'tape'], ['DRAW', 'cord'],
];

const CONFIG = {
  home: '/cza',
  shortName: 'Convince Zipper',
  contactPath: '/cza/contact',
  heroSlides: ['metal zippers.jpg', 'elastic.jpg', 'drawcord.jpeg', '1.jpg'],
  heroSentence: 'We make every zipper, tape and cord your garment needs under one roof',
  // Convince Group er hero design
  hero: {
    eyebrow: 'Products  ·  Convince Zipper & Accessories',
    sentence: ['Every zipper, tape and cord', 'your garment needs.'],
    lead: 'Browse our zippers and garment accessories, or request a quote for your next order.',
    actions: (
      <>
        <a href="#apr-catalogue" className="cg-btn cg-btn--light">
          Browse Catalogue <i className="fas fa-arrow-down" />
        </a>
        <Link to="/cza/contact" className="cg-btn cg-btn--ghost">Request a Quote</Link>
      </>
    ),
    tags: ['Vislon', 'Nylon', 'Metal', 'Tapes & Cords'],
  },
  categories: CATEGORIES,
  matchCategory: (name) => (KEYWORDS.find(([k]) => name.includes(k)) || [])[1] || null,
  capabilities: CAPABILITIES,
  ctaTitle: 'Ready to Source Quality Products?',
  ctaText: 'Contact our sales team for quotes, samples, and technical specifications',
  inquiry: {
    subject: 'Product Inquiry - Convince Zipper',
    body: `Dear Convince Zipper Team,

I am interested in your zipper products and would like to get more information.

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

const Products = () => <CatalogPage Base={Base2} config={CONFIG} />;

export default Products;
