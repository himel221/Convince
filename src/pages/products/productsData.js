/* Products page er data.
   Notun product add korte: category er `products` array te ekta object add koro.
   img = /public/images er file name. Software product e img na thakle icon dekhabe. */
import { PRODUCTS as SOFTWARE, productPath } from '../computer/computerData.js';

export const IMG = (name) => process.env.PUBLIC_URL + '/images/' + encodeURI(name);

export const QUOTE_EMAIL = 'info@convincebd.com';

export const CATEGORIES = [
  {
    id: 'apparels',
    name: 'Apparels',
    fullName: 'Apparel Products',
    company: 'Convince Apparels Ltd.',
    icon: 'fa-shirt',
    cover: 'sweater1.jpg',
    link: '/cal/products',
    description: 'Premium sweaters, cardigans, vests and knitwear made on fully automated Jacquard machines for global fashion brands.',
    products: [
      { code: 'AP-01', name: 'Classic Crew Neck', img: 'crewneck.jpg', description: 'Timeless crew neck sweater with a clean silhouette, ideal for everyday and core collections.', features: ['Acrylic / Cotton blends', 'S – XXL', 'Custom colours'] },
      { code: 'AP-02', name: 'V-Neck Pullover', img: 'vneck.jpg', description: 'Smart V-neck pullover that layers easily over shirts for casual and business wear.', features: ['Fine & medium gauge', 'S – XXL', 'Rib trims'] },
      { code: 'AP-03', name: 'Cardigan', img: 'cardigan.jpg', description: 'Zipper or button-front cardigans in a range of gauges, stitches and finishes.', features: ['Zip / button front', 'Pocket options', 'Custom colours'] },
      { code: 'AP-04', name: 'Button Sweater', img: 'Buttonsweater.jpg', description: 'Button-placket sweater combining classic styling with a comfortable knit.', features: ['Placket options', 'Soft hand feel', 'S – XXL'] },
      { code: 'AP-05', name: 'Fair Isle Sweater', img: 'Fairsweater.jpg', description: 'Multi-colour Jacquard patterns knitted with precision for seasonal collections.', features: ['Jacquard pattern', 'Multi-colour', 'Custom artwork'] },
      { code: 'AP-06', name: 'Striped Sweater', img: 'StripedSweater.jpg', description: 'Bold or subtle stripe engineering for fashion-forward knitwear lines.', features: ['Engineered stripes', 'Colour blocking', 'All gauges'] },
      { code: 'AP-07', name: 'Versatile Sweater', img: 'VersatileSweater.jpg', description: 'All-season sweater designed to move from casual to smart with ease.', features: ['All-season weight', 'Relaxed fit', 'Custom colours'] },
      { code: 'AP-08', name: 'Waistcoat Vest', img: 'Waistcoat.jpg', description: 'Tailored knitted waistcoat for smart-casual and formal layering.', features: ['Button front', 'Tailored fit', 'S – XXL'] },
      { code: 'AP-09', name: 'Knit Vest', img: 'KnitVests.jpg', description: 'Sleeveless knit vest, a versatile layering piece for every season.', features: ['V / crew neck', 'Rib trims', 'Custom colours'] },
      { code: 'AP-10', name: 'Fine Gauge Knit', img: 'fineknit.jpg', description: 'Lightweight, refined knitwear with a smooth surface and elegant drape.', features: ['12GG – 14GG', 'Lightweight', 'Premium yarns'] },
      { code: 'AP-11', name: 'Chunky Knit', img: 'chunkyknit.jpg', description: 'Heavy, cosy knitwear with bold texture for autumn and winter ranges.', features: ['3GG – 5GG', 'Heavy weight', 'Textured stitches'] },
      { code: 'AP-12', name: 'Cable Knit', img: 'cableknit.jpg', description: 'Classic cable structures that add depth and heritage character.', features: ['Cable structures', '5GG – 7GG', 'Custom designs'] },
      { code: 'AP-13', name: 'Ponchos', img: 'ponchos.jpg', description: 'Fashion ponchos and wraps with fringe, pattern and texture options.', features: ['One size / custom', 'Fringe options', 'Jacquard'] },
    ],
  },
  {
    id: 'zipper',
    name: 'Zipper & Accessories',
    fullName: 'Zipper & Accessories',
    company: 'Convince Zipper & Accessories Ltd.',
    icon: 'fa-grip-lines-vertical',
    cover: 'zipper.jpg',
    link: '/cza/products',
    description: 'Vislon, nylon and metal zippers plus tapes, cords and trims, certified by SGS and OEKO-TEX.',
    products: [
      { code: 'ZP-01', name: 'Nylon Zipper', img: 'nylon.jpg', description: 'Smooth, flexible coil zippers for jackets, bags and lightweight garments.', features: ['Size #3 – #10', 'All colours', 'Custom length'] },
      { code: 'ZP-02', name: 'Vislon Zipper', img: 'zipper.jpg', description: 'Durable moulded plastic zippers for outerwear, sportswear and luggage.', features: ['Size #5 – #10', '20+ stock colours', 'Custom length'] },
      { code: 'ZP-03', name: 'Metal Zipper', img: 'metal.jpg', description: 'Premium metal zippers for denim, leather goods and high-end fashion.', features: ['Brass / nickel / antique', 'Size #3 – #10', 'Custom pullers'] },
      { code: 'ZP-04', name: 'Elastic Band', img: 'elastic.jpg', description: 'High-recovery elastic for waistbands, cuffs and sportswear.', features: ['Width 1/4" – 4"', 'Knitted / woven', 'Custom colours'] },
      { code: 'ZP-05', name: 'Gum Tape', img: 'tap.jpg', description: 'Adhesive gum tape for garment assembly and temporary bonding.', features: ['Width 1/2" – 2"', 'Strong bond', 'Roll packing'] },
      { code: 'ZP-06', name: 'Twill Tape', img: 'twill.jpg', description: 'Strong twill tape for reinforcement, hanging loops and trims.', features: ['Width 1/4" – 1"', 'Cotton / polyester', 'Multiple colours'] },
      { code: 'ZP-07', name: 'Draw String', img: 'Draw.jpg', description: 'Round and flat drawstrings for hoodies, bags and waistbands.', features: ['2mm – 6mm', 'Custom tipping', 'All colours'] },
      { code: 'ZP-08', name: 'Draw Cord', img: 'drawcord.jpeg', description: 'Heavy-duty cords for outdoor gear, backpacks and sportswear.', features: ['3mm – 8mm', 'Nylon / polyester', 'Custom length'] },
      { code: 'ZP-09', name: 'Interlining', img: 'interlining.webp', description: 'Fusible and non-fusible interlinings for shape and structure.', features: ['Fusible / sew-in', 'Woven & non-woven', 'Multiple weights'] },
      { code: 'ZP-10', name: 'PVC Sheet', img: 'pvc.jpg', description: 'Clear and coloured PVC sheets for packaging and accessories.', features: ['Multiple gauges', 'Clear / coloured', 'Cut to size'] },
      { code: 'ZP-11', name: 'Poly Bag', img: 'polybag.webp', description: 'Garment poly bags with printing and warning text options.', features: ['Custom sizes', 'Self-adhesive', 'Printed options'] },
      { code: 'ZP-12', name: 'Sewing Thread', img: 'thread.jpg', description: 'Strong, consistent sewing thread for high-speed production lines.', features: ['Spun polyester', 'Wide shade card', 'Cone packing'] },
    ],
  },
  {
    id: 'dyeing',
    name: 'Dyeing',
    fullName: 'Dyeing Solutions',
    company: 'Convince Dyeing Industries Ltd.',
    icon: 'fa-palette',
    cover: 'dyeing.jpg',
    link: '/cdl/products',
    description: 'Yarn, fabric and garment dyeing backed by a modern laboratory and 40,000 lbs/day capacity.',
    products: [
      { code: 'DY-01', name: 'Cotton Yarn Dyeing', img: 'yarn.jpg', description: 'Even, vibrant shades on cotton yarn with excellent fastness.', features: ['Reactive dyes', 'Lab-matched shades', 'High fastness'] },
      { code: 'DY-02', name: 'Polyester Yarn Dyeing', img: 'polyester-yarn-dyeing.jpg', description: 'High-temperature dyeing of polyester yarn for bright, durable colour.', features: ['HT dyeing', 'Bright shades', 'Sublimation resistant'] },
      { code: 'DY-03', name: 'Blended Yarn Dyeing', img: 'blended-yarn-dyeing.webp', description: 'Uniform colour on blended yarns through controlled two-bath processes.', features: ['Blend expertise', 'Shade consistency', 'Custom colours'] },
      { code: 'DY-04', name: 'Cotton Fabric Dyeing', img: 'cotton-fabric-dyeing.jpg', description: 'Bulk dyeing of cotton knit and woven fabrics with consistent results.', features: ['Knit & woven', 'Large batches', 'Soft finish'] },
      { code: 'DY-05', name: 'Polyester Fabric Dyeing', img: 'polyester-fabric-dyeing.webp', description: 'Disperse dyeing of polyester fabrics for sportswear and fashion.', features: ['Disperse dyes', 'Wide colour range', 'Heat setting'] },
      { code: 'DY-06', name: 'Blended Fabric Dyeing', img: 'blended-fabric-dyeing.jpg', description: 'Accurate colour on CVC and PC blended fabrics.', features: ['CVC / PC blends', 'Shade matching', 'Consistent quality'] },
      { code: 'DY-07', name: 'Reactive Garment Dyeing', img: 'reactivedyeing.jpg', description: 'Garment-level reactive dyeing for rich colour and soft handle.', features: ['Finished garments', 'Rich shades', 'Wash resistant'] },
      { code: 'DY-08', name: 'Pigment Garment Dyeing', img: 'pigment-dyeing.webp', description: 'Pigment dyeing for vintage, washed-out fashion looks.', features: ['Vintage effects', 'Soft finish', 'Cost effective'] },
      { code: 'DY-09', name: 'Enzyme Wash', img: 'enzyme-wash.webp', description: 'Enzyme washing for a smooth surface and premium soft feel.', features: ['Bio-polishing', 'Soft hand feel', 'Reduced pilling'] },
      { code: 'DY-10', name: 'Disperse Dyeing', img: 'disperse-dyeing.webp', description: 'Professional disperse dyeing for synthetic fibres.', features: ['Synthetics', 'HT process', 'Excellent fastness'] },
      { code: 'DY-11', name: 'Vat Dyeing', img: 'vat-dyeing.webp', description: 'Vat dyeing for outstanding wash and light fastness on cellulosics.', features: ['Top fastness', 'Cellulosic fibres', 'Deep shades'] },
      { code: 'DY-12', name: 'Sulfur Dyeing', img: 'Sulfur Dyeing.jpg', description: 'Economical sulfur dyeing for deep blacks, navies and browns.', features: ['Deep dark shades', 'Economical', 'Cotton fibres'] },
    ],
  },
  {
    id: 'software',
    name: 'Software',
    fullName: 'Software Solutions',
    company: 'Convince Computer Ltd.',
    icon: 'fa-laptop-code',
    cover: 'CCL.jpg',
    link: '/ccl',
    description: 'ERP, HR, payroll and industry software built by Convince Computer Ltd. for businesses of every size.',
    products: SOFTWARE.map((p, i) => ({
      code: `SW-${String(i + 1).padStart(2, '0')}`,
      name: p.title,
      img: p.img,
      icon: p.icon,
      description: p.desc,
      long: p.long,
      features: p.features.slice(0, 3),
      allFeatures: p.features,
      link: productPath(p.key),
    })),
  },
];

/* Flat list: protita product e category info shoho */
export const ALL_PRODUCTS = CATEGORIES.flatMap((c) =>
  c.products.map((p) => ({
    ...p,
    categoryId: c.id,
    categoryName: c.name,
    categoryIcon: c.icon,
    company: c.company,
    link: p.link || c.link,
  }))
);

export const quoteUrl = (product) => {
  const subject = product
    ? `Quote Request: ${product.name} (${product.code})`
    : 'Quote Request - Convince Group Products';
  const body = product
    ? `Dear Convince Group Team,\n\nI would like to request a quote for the following product:\n\nProduct: ${product.name}\nCode: ${product.code}\nCategory: ${product.categoryName}\n\nPlease share pricing, minimum order quantity, available options and delivery timeline.\n\nBest regards,\n[Your Name]\n[Company]\n[Phone]`
    : `Dear Convince Group Team,\n\nI am interested in your products and would like to request a quote.\n\nRequirements:\n- Product(s):\n- Quantity:\n- Target delivery date:\n\nBest regards,\n[Your Name]\n[Company]\n[Phone]`;
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${QUOTE_EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
