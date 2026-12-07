/* Shared data for the Convince Computer Ltd. pages.
   Edit products / technologies here and every page updates. */

export const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;
const DEVICON = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${path}.svg`;

/* ---------- Technologies (from the CCL company profile) ----------
   `logo` = devicon image; techs without a public logo use a Font Awesome `icon`. */
export const TECH_GROUPS = [
  { key: 'app', name: 'Application Development' },
  { key: 'db', name: 'RDBMS' },
  { key: 'web', name: 'Web Technologies' },
  { key: 'server', name: 'Web Server' },
  { key: 'qa', name: 'QA Tool' },
  { key: 'pm', name: 'Project Management' },
  { key: 'design', name: 'Software Design' },
];

export const TECH = [
  { key: 'vbnet', group: 'app', name: 'VB.NET', logo: DEVICON('visualbasic/visualbasic-original'), about: 'Microsoft’s Visual Basic for .NET, used for robust Windows business applications.' },
  { key: 'csharp', group: 'app', name: 'C#.NET', logo: DEVICON('csharp/csharp-original'), about: 'Modern, type-safe .NET language for enterprise desktop and web systems.' },
  { key: 'oracledev', group: 'app', name: 'Oracle Developer', logo: DEVICON('oracle/oracle-original'), about: 'Oracle Forms & Reports for data-intensive, transaction-heavy applications.' },
  { key: 'vstudio', group: 'app', name: 'Visual Studio', logo: DEVICON('visualstudio/visualstudio-plain'), about: 'Microsoft’s integrated development environment for .NET solutions.' },
  { key: 'zend', group: 'app', name: 'Zend Studio', logo: DEVICON('zend/zend-original'), about: 'Professional IDE for building and debugging PHP applications.' },

  { key: 'oracle', group: 'db', name: 'Oracle', logo: DEVICON('oracle/oracle-original'), about: 'High-availability database for large, mission-critical systems.' },
  { key: 'sqlserver', group: 'db', name: 'MS SQL Server', logo: DEVICON('microsoftsqlserver/microsoftsqlserver-original'), about: 'Microsoft’s enterprise relational database for transactional business data.' },
  { key: 'mysql', group: 'db', name: 'MySQL', logo: DEVICON('mysql/mysql-original'), about: 'Popular open-source database for web and business applications.' },
  { key: 'access', group: 'db', name: 'MS Access', icon: 'fa-database', about: 'Desktop database for departmental tools and small-office applications.' },

  { key: 'php', group: 'web', name: 'PHP', logo: DEVICON('php/php-original'), about: 'Server-side language behind fast, flexible web applications and portals.' },
  { key: 'aspnet', group: 'web', name: 'ASP.NET', logo: DEVICON('dot-net/dot-net-original'), about: 'Microsoft’s framework for secure, scalable web applications.' },
  { key: 'javascript', group: 'web', name: 'JavaScript', logo: DEVICON('javascript/javascript-original'), about: 'The language of interactive, responsive web interfaces.' },
  { key: 'vbscript', group: 'web', name: 'VBScript', icon: 'fa-file-code', about: 'Scripting for classic ASP pages and Windows automation.' },
  { key: 'html', group: 'web', name: 'HTML', logo: DEVICON('html5/html5-original'), about: 'The standard markup for structured, accessible web pages.' },
  { key: 'dhtml', group: 'web', name: 'DHTML', icon: 'fa-code', about: 'Dynamic HTML for interactive page behaviour.' },
  { key: 'flash', group: 'web', name: 'Flash', icon: 'fa-bolt', about: 'Rich animated and interactive web content.' },

  { key: 'apache', group: 'server', name: 'Apache', logo: DEVICON('apache/apache-original'), about: 'The world’s most widely used open-source web server.' },
  { key: 'iis', group: 'server', name: 'IIS', icon: 'fa-server', about: 'Microsoft Internet Information Services for hosting .NET applications.' },

  { key: 'testcomplete', group: 'qa', name: 'TestComplete', icon: 'fa-list-check', about: 'Automated functional and regression testing for desktop and web applications.' },
  { key: 'msproject', group: 'pm', name: 'MS Project', icon: 'fa-diagram-project', about: 'Planning, scheduling and tracking for every project we deliver.' },

  { key: 'uml', group: 'design', name: 'UML', icon: 'fa-sitemap', about: 'Unified Modeling Language for clear, shared system designs.' },
  { key: 'visio', group: 'design', name: 'MS Visio', icon: 'fa-shapes', about: 'Process flows, architecture and data diagrams.' },
  { key: 'rose', group: 'design', name: 'Rational Rose', icon: 'fa-cubes', about: 'Model-driven design and documentation for complex systems.' },
];
export const TECH_BY_KEY = Object.fromEntries(TECH.map((t) => [t.key, t]));

/* ---------- Products ----------
   The first five are the core products from the company profile.
   `stack` lists the TECH keys used to build each product (drives the technology pages). */
export const PRODUCTS = [
  {
    key: 'erp',
    tag: 'Flagship',
    title: 'ERP for Garments Industry',
    img: 'CCL.jpg',
    icon: 'fa-layer-group',
    desc: 'One centralised framework for sales, materials, manufacturing, finance and HR.',
    long: 'Manufacturing organisations are complex systems where sales, distribution, manufacturing, materials, finance, human resources and maintenance must work towards one purpose. Our ERP for the garments industry provides a centralised framework for all data and processes, customised to each client’s operations, so every business activity is integrated and operational efficiency improves.',
    features: ['Merchandising & sales', 'Materials & inventory control', 'Production planning', 'Finance & accounts', 'Human resources & payroll', 'Maintenance & distribution'],
    stack: ['csharp', 'aspnet', 'sqlserver', 'iis', 'uml', 'testcomplete'],
  },
  {
    key: 'hrm',
    tag: 'Core Product',
    title: 'Convince HRM Pro',
    img: 'HRM.jpg',
    icon: 'fa-users-gear',
    desc: 'HR and payroll processed accurately and quickly, with full control.',
    long: 'Created with HR expertise, Convince HRM Pro manages the employee database, payroll, recruitment, skills and training, working time and employee benefits, with performance reviews and statistical reporting built in. It removes administrative work so your team can focus on people and decisions, and adapts easily as your requirements change.',
    features: ['Employee database', 'Payroll processing', 'Recruitment', 'Skills & training', 'Working time & benefits', 'Performance reviews & statistics'],
    stack: ['vbnet', 'sqlserver', 'vstudio', 'testcomplete'],
  },
  {
    key: 'inventory',
    tag: 'Core Product',
    title: 'Convince Inventory',
    img: 'ccl-p-inventory.jpg',
    icon: 'fa-boxes-stacked',
    desc: 'Real-time stock balances, costs, locations and serial numbers.',
    long: 'Designed with maximum flexibility for today’s inventory managers, Convince Inventory automatically tracks balances, serial numbers and product-line information, so you always know your inventory costs and locations. Balances update in real time for accurate material requirement planning (MRP) and production control.',
    features: ['Real-time balances', 'Serial number tracking', 'Multi-location stock', 'LIFO, FIFO, weighted average & standard cost', 'MRP & production control', 'Extensive reporting'],
    stack: ['csharp', 'sqlserver', 'vstudio'],
  },
  {
    key: 'accounts',
    tag: 'Core Product',
    title: 'Convince Accounts',
    img: 'ccl-p-accounts.jpg',
    icon: 'fa-file-invoice-dollar',
    desc: 'Flexible, comprehensive double-entry accounting that is easy to use.',
    long: 'A double-entry accounting system that is sophisticated yet easy to use. It can run on its own or as part of the integrated enterprise suite, where documents from purchase, sales, inventory and production flow straight into financial accounting, cutting the time spent recording every transaction.',
    features: ['Double-entry accounting', 'General ledger', 'Payables & receivables', 'Financial statements', 'Integration with purchase, sales & inventory', 'Standalone or integrated'],
    stack: ['vbnet', 'oracle', 'oracledev'],
  },
  {
    key: 'hospital',
    tag: 'Core Product',
    title: 'Hospital Management System',
    img: 'ccl-p-hospital.jpg',
    icon: 'fa-hospital',
    desc: 'A complete hospital information system, from front desk to pharmacy.',
    long: 'Patient registration, appointments, wards, pharmacy, billing and medical records, connected so doctors, nurses and accounts work from the same information.',
    features: ['Patient registration', 'Appointment scheduling', 'Ward management', 'Pharmacy management', 'Billing', 'Medical records'],
    stack: ['aspnet', 'sqlserver', 'javascript', 'iis'],
  },
  {
    key: 'payroll',
    tag: 'HRM Pro Module',
    title: 'Payroll Management',
    img: 'PAYROLL.jpg',
    icon: 'fa-money-check-dollar',
    desc: 'Accurate, on-time salary runs with overtime, bonus and tax.',
    long: 'Process salary for thousands of workers in minutes. Overtime, attendance bonus, deductions and tax are calculated automatically, and bank advice and payslips are generated in one click.',
    features: ['Salary processing', 'Overtime & bonus', 'Tax calculation', 'Bank advice', 'Payslips', 'Labour-law aware rules'],
    stack: ['vbnet', 'sqlserver'],
  },
  {
    key: 'acm',
    tag: 'HRM Pro Module',
    title: 'Access Control',
    img: 'ACM.jpg',
    icon: 'fa-fingerprint',
    desc: 'Card, biometric and face-based entry tied into attendance.',
    long: 'Connects card readers, fingerprint and face devices across gates and floors. Every punch flows straight into attendance and payroll, with real-time logs for security teams.',
    features: ['Device integration', 'Biometric & card', 'Real-time gate logs', 'Visitor management', 'Attendance sync', 'Alerts'],
    stack: ['csharp', 'sqlserver'],
  },
  {
    key: 'gratuity',
    tag: 'HRM Pro Module',
    title: 'Gratuity & Settlement',
    img: 'GRATUITY.jpg',
    icon: 'fa-scale-balanced',
    desc: 'Automated gratuity, PF and end-of-service calculations.',
    long: 'Policy-driven formulas calculate gratuity, provident fund and final settlement automatically, with a complete audit trail for every payout.',
    features: ['Gratuity calculation', 'Provident fund', 'Final settlement', 'Policy rules', 'Audit trail', 'Reports'],
    stack: ['vbnet', 'sqlserver'],
  },
  {
    key: 'diagnostic',
    tag: 'Healthcare',
    title: 'Diagnostic Software',
    img: 'ccl-p-diagnostic.jpg',
    icon: 'fa-microscope',
    desc: 'Lab management for diagnostic centres.',
    long: 'Track every sample from collection to report. Test management, report generation, billing and inventory control built for diagnostic centres of any size.',
    features: ['Patient management', 'Test tracking', 'Report generation', 'Billing system', 'Inventory control'],
    stack: ['php', 'mysql', 'javascript', 'apache'],
  },
  {
    key: 'rtgsa',
    tag: 'Supply Chain',
    title: 'RTGSA',
    img: 'ccl-p-rtgsa.jpg',
    icon: 'fa-diagram-project',
    desc: 'Real-time garment sourcing and allocation.',
    long: 'Real-time garment sourcing and allocation system that matches orders to suppliers, tracks progress live and gives merchandisers analytics for faster decisions.',
    features: ['Order management', 'Supplier allocation', 'Real-time tracking', 'Report analytics'],
    stack: ['php', 'mysql', 'javascript', 'html'],
  },
  {
    key: 'distfin',
    tag: 'Finance',
    title: 'Distributor Finance',
    img: 'ccl-p-distfin.jpg',
    icon: 'fa-hand-holding-dollar',
    desc: 'Distributor financing and loan tracking.',
    long: 'Manage distributor loans, collections and commissions with complete financial reporting for head office.',
    features: ['Loan management', 'Collection tracking', 'Commission calculation', 'Financial reporting'],
    stack: ['php', 'mysql', 'zend', 'apache'],
  },
];
export const PRODUCT_BY_KEY = Object.fromEntries(PRODUCTS.map((p) => [p.key, p]));

export const projectsFor = (techKey) => PRODUCTS.filter((p) => p.stack.includes(techKey));

export const productPath = (key) => `/ccl/product/${key}`;
export const techPath = (key) => `/ccl/tech/${key}`;

/* ---------- Services (from the CCL company profile) ----------
   promise      outcome headline
   desc         short summary (home page)
   overview     longer text (details page)
   includes     what the service covers
   deliverables what the client receives
   benefits     why it matters (details page)
   approach     how we deliver it, 4 steps (details page)
   stack        TECH keys (may be empty)
   img          optional photo in /public/images; without it an illustration is shown */
export const SERVICES = [
  {
    key: 'erp',
    icon: 'fa-layer-group',
    title: 'ERP Solutions',
    promise: 'Every department on one database.',
    desc: 'Convince ERP is installed quickly and integrates all departments into a single architecture running on one database, so you enter data once and get accurate reports.',
    overview: 'Convince ERP optimises and structures your work processes. By integrating all departments into a single service architecture that runs off one database, completely and safely, it minimises data entry and delivers accurate reports for quick action on business challenges. Its modular frame lets you implement one or more modules without buying the whole package, and add new modules when you need them.',
    includes: ['Quick installation & configuration', 'Single database for all departments', 'Modular: start with what you need', 'Accurate, real-time reporting'],
    deliverables: ['Implementation plan', 'Configured modules', 'User training'],
    benefits: [
      { icon: 'fa-database', title: 'One source of truth', desc: 'Every department works from the same live data.' },
      { icon: 'fa-puzzle-piece', title: 'Buy only what you need', desc: 'Implement one module now and add others later.' },
      { icon: 'fa-chart-line', title: 'Faster decisions', desc: 'Accurate reports without waiting for spreadsheets.' },
    ],
    approach: [
      { title: 'Assess', desc: 'Map your departments, processes and priorities.' },
      { title: 'Configure', desc: 'Set up the modules around your workflows.' },
      { title: 'Migrate & train', desc: 'Move your data and train every user group.' },
      { title: 'Go live & grow', desc: 'Launch, support and add modules as you grow.' },
    ],
    stack: ['csharp', 'aspnet', 'sqlserver', 'oracle'],
  },
  {
    key: 'custom',
    icon: 'fa-code',
    title: 'Software Solutions',
    promise: 'Bespoke software, built around your requirements.',
    desc: 'Development and deployment of bespoke software across a broad range of platforms, from order management systems to specialist research applications.',
    overview: 'Convince Computer Ltd. specialises in the development and deployment of bespoke software, custom-tailored to your requirements across a broad range of platforms. From order management systems to specialist research applications, we build what your business needs. Our experience integrating back-office software with internet applications lets you harness the web through software-as-a-service solutions.',
    includes: ['Requirement analysis & solution design', 'Bespoke desktop & web applications', 'Back-office to internet integration', 'Software-as-a-service solutions'],
    deliverables: ['Solution blueprint', 'Tested software', 'Source code & documentation'],
    benefits: [
      { icon: 'fa-puzzle-piece', title: 'Fits your process', desc: 'Built around your workflows, approvals and reports.' },
      { icon: 'fa-plug', title: 'Connected', desc: 'Integrates your back office with web applications.' },
      { icon: 'fa-key', title: 'You own it', desc: 'Full source code and documentation.' },
    ],
    approach: [
      { title: 'Discover', desc: 'Understand your requirements and users.' },
      { title: 'Design', desc: 'Architecture, data model and UML design.' },
      { title: 'Build & test', desc: 'Development with QA at every stage.' },
      { title: 'Deploy & support', desc: 'Roll-out, training and ongoing support.' },
    ],
    stack: ['vbnet', 'csharp', 'oracledev', 'vstudio'],
  },
  {
    key: 'web',
    icon: 'fa-globe',
    title: 'Web & Internet Solutions',
    promise: 'From a simple web page to full e-business.',
    desc: 'Our consultants shape the right internet strategy, and our designers and developers build interactive online applications tailored to your corporate vision.',
    overview: 'We begin with expert consultants working with you on the most suitable internet strategy for your business, whether a simple web page, a full brochure website or a fully integrated e-business system. Combining ASP.NET, PHP and JavaScript with in-depth Oracle, MS SQL Server and MySQL capability, our designers and developers produce interactive online applications tailor-made to your corporate philosophy and vision.',
    includes: ['Internet strategy consulting', 'Corporate & brochure websites', 'Integrated e-business systems', 'Database-driven web applications'],
    deliverables: ['Web strategy', 'Design & build', 'Hosting setup & handover'],
    benefits: [
      { icon: 'fa-compass', title: 'Strategy first', desc: 'The right solution for your business goals.' },
      { icon: 'fa-pen-ruler', title: 'Designed for your brand', desc: 'Tailored to your corporate philosophy and vision.' },
      { icon: 'fa-database', title: 'Data-driven', desc: 'Backed by Oracle, SQL Server or MySQL.' },
    ],
    approach: [
      { title: 'Plan', desc: 'Goals, audience and internet strategy.' },
      { title: 'Design', desc: 'Creative design for every screen.' },
      { title: 'Develop', desc: 'Front-end, back-end and database.' },
      { title: 'Launch', desc: 'Hosting, go-live and improvements.' },
    ],
    stack: ['aspnet', 'php', 'javascript', 'mysql', 'apache', 'iis'],
  },
  {
    key: 'qa',
    icon: 'fa-list-check',
    title: 'QA Testing',
    promise: 'Complete quality assurance, not just testing.',
    desc: 'A team of QA professionals with over 20,000 hours of external QA experience, using up-to-date tools to find a system’s weak points before your users do.',
    overview: 'Our QA professionals bring over 20,000 hours of external QA experience and use the most up-to-date technologies to make testing effective and thorough. Specialists analyse systems beyond basic testing to uncover weak points, and in the most difficult cases our top developers perform the testing. We deliver complete quality assurance: a planned, systematic pattern of actions that ensures the system conforms to its technical requirements, and activities that evaluate how it is developed and maintained.',
    includes: ['Functional & regression testing', 'Automated testing with TestComplete', 'System analysis beyond basic testing', 'Development-process evaluation'],
    deliverables: ['Test plan', 'Defect reports', 'Quality sign-off'],
    benefits: [
      { icon: 'fa-user-check', title: 'Experienced team', desc: '20,000+ hours of external QA experience.' },
      { icon: 'fa-magnifying-glass', title: 'Weak points found early', desc: 'Analysis that goes beyond basic testing.' },
      { icon: 'fa-circle-check', title: 'Requirements met', desc: 'Systematic checks against technical requirements.' },
    ],
    approach: [
      { title: 'Plan', desc: 'Test strategy, scope and test cases.' },
      { title: 'Test', desc: 'Manual and automated test execution.' },
      { title: 'Report', desc: 'Defects logged, tracked and retested.' },
      { title: 'Assure', desc: 'Process review and quality sign-off.' },
    ],
    stack: ['testcomplete'],
  },
  {
    key: 'consult',
    icon: 'fa-lightbulb',
    title: 'Consultancy',
    promise: 'Delivered on time, within budget, right first time.',
    desc: 'Project management drawn from a wealth of domain experience, guiding every implementation through to a successful go-live.',
    overview: 'Bringing a solution together and ensuring a successful implementation and go-live involves many elements. We provide our own project management, drawing on a wealth of domain experience from corresponding projects, and we understand the dependencies that, if left to chance, can halt a crucial project. Our project managers work hand-in-glove with your project team, sharing ownership of every project, to deliver within budget and on time.',
    includes: ['Project management', 'Implementation & go-live planning', 'Dependency & risk management', 'Process & system design'],
    deliverables: ['Project plan', 'Status reporting', 'Successful sign-off'],
    benefits: [
      { icon: 'fa-bullseye', title: 'Right first time', desc: 'Researched, frequently exercised project pathways.' },
      { icon: 'fa-calendar-check', title: 'On time, on budget', desc: 'A track record of meeting commitments.' },
      { icon: 'fa-handshake', title: 'Shared ownership', desc: 'We work hand-in-glove with your team.' },
    ],
    approach: [
      { title: 'Understand', desc: 'Goals, scope and dependencies.' },
      { title: 'Plan', desc: 'Schedule, resources and risks in MS Project.' },
      { title: 'Deliver', desc: 'Managed implementation with your team.' },
      { title: 'Sign-off', desc: 'Go-live and customer acceptance.' },
    ],
    stack: ['msproject', 'uml', 'visio', 'rose'],
  },
];
export const SERVICE_BY_KEY = Object.fromEntries(SERVICES.map((s) => [s.key, s]));
export const servicePath = (key) => `/ccl/service/${key}`;

export const ENGAGEMENTS = [
  { icon: 'fa-file-signature', title: 'Fixed Scope', fit: 'Best for well-defined projects', desc: 'Agreed scope, timeline and price up front. No surprises on the invoice.' },
  { icon: 'fa-stopwatch', title: 'Time & Material', fit: 'Best when requirements evolve', desc: 'Pay for the effort actually spent and change priorities as you learn.' },
  { icon: 'fa-users', title: 'Dedicated Team', fit: 'Best for long-term products', desc: 'A CCL team that works as an extension of yours, under your direction.' },
];

export const GROUP = [
  { to: '/cal', icon: 'fa-shirt', name: 'Convince Apparels' },
  { to: '/cza', icon: 'fa-grip-lines-vertical', name: 'Convince Zipper & Accessories' },
  { to: '/cdl', icon: 'fa-palette', name: 'Convince Dyeing Industries' },
];

/* Contact details used by the header, contact section and AI assistant.
   Leave `phone` empty to hide it everywhere. */
export const CONTACT = {
  email: 'info@convincebd.com',
  phone: '',      // e.g. '+880 1XXX-XXXXXX'
  address: 'Plot 68-71, Block K, Road 4, Rupnagar C/A, Dhaka 1216, Bangladesh',
  website: 'https://www.convincebd.com/',
  hours: 'Sat – Thu, 9:00 AM – 5:00 PM', // office hours
};

/* ---------- About CCL (from the company profile) ---------- */
export const ABOUT = {
  founded: 'April 2000',
  story: [
    'Convince Computer Ltd. (CCL) was established in April 2000 as a limited company under the Companies Act and registered with the Registrar of Joint Stock Companies, Dhaka, Bangladesh. It is a multifaceted IT solutions company, enabling businesses to leverage leading-edge technology to gain a sustainable competitive advantage in today’s complex marketplace.',
    'We provide high-quality software and web services across a broad range of industries, and have gained years of experience helping companies convert business needs into usable solutions.',
    'We bring a powerful combination of technological expertise and domain knowledge. At CCL, quality software is not just bug-free and cost-effective, but a solution that serves the customer’s needs accurately.',
  ],
  vision: 'To be the leader in providing time-tested, state-of-the-art, emerging technology solutions and services that help customers address their business needs and stay competitive through new and innovative solutions.',
  mission: 'To become a leader in providing strategic IT solutions by improving our customers’:',
  missionPoints: ['Reliability, productivity & performance', 'Return on investment (ROI)'],
};

/* Client list from the company profile.
   logo    file in /public/images/clients/ (empty = text wordmark is shown); logoBg: 'dark' for white logos
   project the software / project CCL delivered. Fill these in; until then the sector is shown. */
export const CLIENT_SECTORS = {
  rmg: { name: 'Garments & Textiles', icon: 'fa-shirt' },
  acc: { name: 'Accessories & Packaging', icon: 'fa-tags' },
  bank: { name: 'Banking & Finance', icon: 'fa-building-columns' },
  gov: { name: 'Government & Defence', icon: 'fa-landmark' },
  edu: { name: 'Education & Research', icon: 'fa-graduation-cap' },
  corp: { name: 'Corporate & Healthcare', icon: 'fa-briefcase' },
};

export const CLIENTS = [
  { slug: 'citibank', name: 'Citibank N.A.', sector: 'bank', logo: 'citibank.svg', project: '' },
  { slug: 'walton', name: 'WALTON (RB Group)', sector: 'corp', logo: 'walton.svg', project: '' },
  { slug: 'du', name: 'University of Dhaka', sector: 'edu', logo: 'du.png', project: '' },
  { slug: 'police', name: 'Bangladesh Police', sector: 'gov', logo: 'police.png', project: '' },
  { slug: 'ucbl', name: 'United Commercial Bank (UCBL)', sector: 'bank', logo: 'ucbl.png', project: '' },
  { slug: 'bgapmea', name: 'BGAPMEA', sector: 'acc', logo: 'bgapmea.png', project: '' },
  { slug: 'etafil', name: 'Etafil (Bangladesh) Ltd.', sector: 'rmg', logo: 'etafil.jpg', project: '' },
  { slug: 'ndc', name: 'National Defence College (NDC)', sector: 'gov', logo: 'ndc.png', logoBg: 'dark', project: '' },
  { slug: 'standardbank', name: 'Standard Bank Ltd. (now Standard Islami Bank)', sector: 'bank', logo: 'standardbank.svg', project: '' },
  { slug: 'cpd', name: 'Centre for Policy Dialogue (CPD)', sector: 'edu', logo: 'cpd.png', project: '' },
  { slug: 'tamishna-dyeing', name: 'Tamishna Dyeing Inds. Ltd.', sector: 'rmg', logo: 'tamishna-group.png', project: '' },
  { slug: 'ispr', name: 'Inter-Services Public Relations (ISPR)', sector: 'gov', logo: 'ispr.png', project: '' },
  { slug: 'savar', name: 'Savar Group', sector: 'corp', logo: '', project: '' },
  { slug: 'evince-labels', name: 'Evince Computerized Labels Ltd.', sector: 'acc', logo: 'evince-group.png', project: '' },
  { slug: 'bu', name: 'Bangladesh University', sector: 'edu', logo: 'bu.png', project: '' },
  { slug: 'abedin', name: 'Abedin Garments Ltd.', sector: 'rmg', logo: '', project: '' },

  { slug: 'dscsc', name: 'Defence Services Command & Staff College', sector: 'gov', logo: 'dscsc.png', project: '' },
  { slug: 'tamishna-fashion', name: 'Tamishna Fashion Wear Ltd.', sector: 'rmg', logo: 'tamishna-group.png', project: '' },
  { slug: 'evince-button', name: 'Evince Button Industries Ltd.', sector: 'acc', logo: 'evince-group.png', project: '' },
  { slug: 'ogsb', name: 'OGSB Maternity Hospital & Training Centre', sector: 'corp', logo: 'ogsb.png', project: '' },
  { slug: 'hollywood', name: 'Hollywood Garments Ltd.', sector: 'rmg', logo: '', project: '' },
  { slug: 'garib', name: 'Garib & Garib Company Limited', sector: 'corp', logo: '', project: '' },
  { slug: 'annesha', name: 'Annesha Style Ltd.', sector: 'rmg', logo: '', project: '' },
  { slug: 'khawaja', name: 'Khawaja Button Industries Ltd.', sector: 'acc', logo: '', project: '' },
  { slug: 'amity', name: 'Amity Design Ltd.', sector: 'rmg', logo: '', project: '' },
  { slug: 'autoequip', name: 'Auto Equipment Ltd (QA Group)', sector: 'corp', logo: 'qa-group.jpg', project: '' },
  { slug: 'birds', name: 'Birds Garments Ltd.', sector: 'rmg', logo: 'birds.svg', project: '' },
  { slug: 'gulshanclub', name: 'Gulshan Youth Club', sector: 'corp', logo: 'gulshanclub.webp', project: '' },
  { slug: 'evedress', name: 'Eve Dress – Shirts Ltd.', sector: 'rmg', logo: '', project: '' },
  { slug: 'kaniz', name: 'Kaniz Garments Ltd.', sector: 'rmg', logo: 'qa-group.jpg', project: '' },
  { slug: 'shomahar', name: 'Shomahar Sweaters Ltd.', sector: 'rmg', logo: '', project: '' },
  { slug: 'welldone', name: 'Welldone Apparels Ltd.', sector: 'rmg', logo: '', project: '' },
];
export const CLIENT_COUNT = CLIENTS.length;

/* Management team (executive resumes from the company profile) */
export const MANAGEMENT = [
  {
    name: 'Rafez Alam Chowdhury',
    role: 'Managing Director',
    photo: 'rafez.jpg',
    featured: true,
    bio: [
      'Mr. Rafez is recognised as one of the pioneer entrepreneurs of the ready-made garments industry in Bangladesh. He started his business in the RMG sector and established Convince Computer Ltd. in 2000, and is a renowned businessman with decades of experience across various sectors.',
      'His mission is to continuously build an organisation that provides industry-best IT professionals, a broad range of technology services and flexible delivery models, so clients get more out of their technology investments in less time.',
    ],
    education: ['B.Sc. in Mechanical Engineering, BUET'],
    positions: [
      { title: 'Managing Director', items: ['Convince Computer Ltd.', 'Evince Accessories Ltd.', 'Convince Zipper & Accessories Ltd.', 'Convince Dyeing Ind. Ltd.', 'Convince Apparels Ltd.'] },
      { title: 'Chairman', items: ['Conscious Health Services Ltd.'] },
      { title: 'Director', items: ['Evince Paper Converting & Packaging Ind. Ltd.', 'Evince Garments Ltd.', 'Evince Limited', 'Evince Computerised Labels Ltd.'] },
      { title: 'President', items: ['Gulshan Youth Club, Gulshan, Dhaka', 'BGAPMEA'] },
    ],
  },
  {
    name: 'Md. Ishtiak Matin',
    role: 'Director',
    bio: [
      'One of the ICT industry’s best-known people, Mr. Ishtiak jointly established Convince Computer Ltd. in 2000. He provides creative direction, oversees the implementation of CCL’s technology solutions and leads corporate strategy, marketing and the business plan.',
      'Working in IT since 1995, he has served as Technical Head for many medium to large projects and has rolled out more than 50 projects. He has been a member of the E-Governance Committee of BASIS and of A2I (Access to Information), Prime Minister’s Office.',
    ],
    education: ['B.Sc. in Electrical & Electronic Engineering, BUET', 'MBA, North South University'],
    highlight: '50+ projects rolled out',
  },
  {
    name: 'Md. Mamun-Ur-Rashid',
    role: 'Consultant',
    bio: [
      'A software professional since 1995 with a proven track record in finance and accounting, ERP, project management methodology, systems audit and process & product quality assurance. He is well known in the ICT industry for his work on banking projects.',
      'He has deep knowledge of PRINCE2, PMP and Agile, and of the CMMI and ISO quality models, acts as a systems auditor and has rolled out more than 40 projects.',
    ],
    education: ['Professional training: CMMI, PMP, ISO 9001 internal auditing, UML'],
    highlight: '40+ projects rolled out',
  },
  {
    name: 'Kazi Ehtesham Shahid',
    role: 'Deputy General Manager',
    bio: [
      'With a Computer Science major, Mr. Ehtesham has led a promising IT team since 1997 and served as Technical Head for many medium to large projects, rolling out more than 30 of them.',
      'He is an expert in database, software, web and networking, managing software services from the product, project, process, people and quality viewpoints.',
    ],
    education: ['B.Sc. in Computer Science, Bangalore University', 'CCNA, Cisco Systems'],
    highlight: '30+ projects rolled out',
  },
  {
    name: 'Mohammad Mustafijur Rahman',
    role: 'Manager (Software)',
    bio: [
      'A software professional since 2001 with a proven track record in the Enterprise Resource Planning (ERP) domain.',
      'He takes on project management, people management, system study and design, and development roles, and has rolled out more than 20 projects as Technical Head.',
    ],
    education: ['ERP specialist'],
    highlight: '20+ projects rolled out',
  },
];
