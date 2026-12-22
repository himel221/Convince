import React from 'react';

/*
 * Group + company gulor brand info (logo, naam). Splash (website khular intro) ar
 * PageTransition (page bodlanor animation) duita-i ekhan theke ney.
 */
export const IMG = (name) => `${process.env.PUBLIC_URL}/images/${name}`;
export const GROUP_LOGO = IMG('cg.png');

// logo: null hole company code (mark) diye logo banano hoy. Company logo file thakle path dao.
export const BRANDS = [
  { id: 'cal', prefix: '/cal', name: 'Convince Apparels', legal: 'Limited', mark: 'CAL', logo: null, tag: 'Sweaters · Knitwear · Jacquard' },
  { id: 'cza', prefix: '/cza', name: 'Convince Zipper & Accessories', legal: 'Limited', mark: 'CZA', logo: null, tag: 'Zippers · Tapes · Trims' },
  { id: 'cdl', prefix: '/cdl', name: 'Convince Dyeing Industries', legal: 'Limited', mark: 'CDL', logo: null, tag: 'Acrylic Yarn Dyeing · Lab' },
  { id: 'ccl', prefix: '/ccl', name: 'Convince Computer', legal: 'Limited', mark: 'CCL', logo: IMG('ccl-logo.png'), light: true, tag: 'ERP · HRM · Enterprise Software' },
];
export const GROUP = { id: 'group', name: 'Convince', legal: 'Group', logo: IMG('cg-blue.png'), tag: 'Apparels · Zippers · Dyeing · Technology', isGroup: true };

export const brandOf = (pathname) =>
  BRANDS.find((b) => pathname === b.prefix || pathname.startsWith(`${b.prefix}/`)) || GROUP;

// Logo file thakle chobi, na thakle code (CAL / CZA / CDL) diye mark
export const BrandLogo = ({ brand, className = '', markClass = 'cg-splash__mark' }) => (
  brand.logo ? (
    <img src={brand.logo} alt="" className={className} draggable="false" />
  ) : (
    <span className={`${markClass} ${className}`}>{brand.mark}</span>
  )
);
