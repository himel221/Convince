// companiesData.js - Convince Group er 4 company (Companies page + Home er horizontal scroll e shared)
export const COMPANIES = [
  {
    id: 'apparels',
    no: '01',
    name: 'Convince Apparels Ltd.',
    short: 'Apparels',
    icon: 'fa-shirt',
    img: 'sweater1.jpg',
    // Companies page er photo collage (4 ta chobi, elomelo stack)
    gallery: ['sweater1.jpg', 'pullovers.jpg', 'cardigan.jpg', 'cableknit.jpg'],
    category: 'apparels',
    link: '/cal',
    contact: '/cal/contact',
    focus: 'Knitwear',
    headline: 'Precision knitwear for global fashion brands',
    // Companies page er chhoto brand line
    summary: 'Automated Jacquard knitting. 100% export-oriented.',
    description:
      'A fully automated, Jacquard-based ready-made garments unit producing 100% export-oriented sweaters, pullovers, zipper and button cardigans, ponchos and vests for international fashion brands.',
    metrics: [
      { label: 'Established', value: '1988' },
      { label: 'Employees', value: '3,500+' },
      { label: 'Capacity', value: '1.5M units/month' },
    ],
    specialties: ['Sweaters', 'Cardigans', 'Pullovers', 'Ponchos', 'Vests'],
  },
  {
    id: 'zipper',
    no: '02',
    name: 'Convince Zipper & Accessories Ltd.',
    short: 'Zipper & Accessories',
    icon: 'fa-grip-lines-vertical',
    img: 'zipper.jpg',
    // Companies page er photo collage (4 ta chobi, elomelo stack)
    gallery: ['zipper.jpg', 'zipper1.jpg', 'metal zippers.jpg', 'vislon.jpg'],
    category: 'zipper',
    link: '/cza',
    contact: '/cza/contact',
    focus: 'Zippers & Trims',
    headline: 'Certified zippers and trims, made in-house',
    summary: 'Vislon, nylon and metal zippers. SGS and OEKO-TEX certified.',
    description:
      'A vertically integrated zipper manufacturing unit producing vislon, nylon and metal zippers certified by leading testing institutions such as SGS and OEKO-TEX, along with tapes, cords and garment accessories.',
    metrics: [
      { label: 'Established', value: '1988' },
      { label: 'Employees', value: '900+' },
      { label: 'Capacity', value: '5M pcs/month' },
    ],
    specialties: ['Vislon', 'Nylon', 'Metal', 'Tapes & Cords', 'Trims'],
  },
  {
    id: 'dyeing',
    no: '03',
    name: 'Convince Dyeing Industries Ltd.',
    short: 'Dyeing',
    icon: 'fa-palette',
    img: 'dyeing.jpg',
    // Companies page er photo collage (4 ta chobi, elomelo stack)
    gallery: ['dyeing.jpg', 'yarn.jpg', 'Dyeing1.jpg', 'polyester-yarn-dyeing.jpg'],
    category: 'dyeing',
    link: '/cdl',
    contact: '/cdl/contact',
    focus: 'Yarn Dyeing',
    headline: 'Precise colour at industrial scale',
    summary: 'Acrylic yarn dyeing, backed by an in-house colour lab.',
    description:
      'An acrylic yarn dyeing unit equipped with a modern laboratory for precise colour matching and testing, with a dyeing capacity of 40,000 lbs per day and a focus on responsible processes.',
    metrics: [
      { label: 'Established', value: '1988' },
      { label: 'Employees', value: '600+' },
      { label: 'Capacity', value: '40,000 lbs/day' },
    ],
    specialties: ['Acrylic Yarn', 'Colour Matching', 'Lab Testing', 'Bulk Dyeing'],
  },
  {
    id: 'computer',
    no: '04',
    name: 'Convince Computer Ltd.',
    short: 'Computer',
    icon: 'fa-laptop-code',
    img: 'CCL.jpg',
    // Companies page er photo collage (4 ta chobi, elomelo stack)
    gallery: ['CCL.jpg', 'ccl-hero-erp.jpg', 'ccl-hero-team.jpg', 'ccl-hero-people.jpg'],
    category: 'software',
    link: '/ccl',
    contact: '/ccl',
    focus: 'Software & ERP',
    headline: 'Software that runs modern businesses',
    summary: 'Custom ERP, HR and payroll, web and mobile solutions.',
    description:
      'A multifaceted custom software development firm focused on Enterprise Resource Planning (ERP) systems, HR and payroll, web and mobile applications, and IT consultancy for every type of business.',
    metrics: [
      { label: 'Established', value: '2000' },
      { label: 'Team', value: '100+' },
      { label: 'Delivered', value: '100+ projects' },
    ],
    specialties: ['ERP', 'HR & Payroll', 'Web', 'Mobile', 'IT Consulting'],
  },
];
