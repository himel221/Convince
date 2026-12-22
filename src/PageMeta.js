import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PRODUCT_BY_KEY, SERVICE_BY_KEY, TECH_BY_KEY } from './pages/computer/computerData.js';

/* Browser tab: protita page er title = oi page er nam, icon = oi company r logo.
   Notun page add korle PAGES e ekta line add koro. */

const GROUP = 'Convince Group';
const APPARELS = 'Convince Apparels Ltd.';
const ZIPPER = 'Convince Zipper & Accessories Ltd.';
const DYEING = 'Convince Dyeing Industries Ltd.';
const CCL = 'Convince Computer Ltd.';

const ICON_GROUP = '/favicon-cg.png';
const ICON_CCL = '/favicon-ccl.png';

// [path, title, icon]
const PAGES = [
  ['/', `${GROUP} | Home`, ICON_GROUP],
  ['/home', `${GROUP} | Home`, ICON_GROUP],
  ['/about', `About Us | ${GROUP}`, ICON_GROUP],
  ['/companies', `Our Companies | ${GROUP}`, ICON_GROUP],
  ['/products', `Products | ${GROUP}`, ICON_GROUP],
  ['/sustainability', `Sustainability | ${GROUP}`, ICON_GROUP],
  ['/contact', `Contact Us | ${GROUP}`, ICON_GROUP],

  ['/cal', APPARELS, ICON_GROUP],
  ['/cal/about', `About Us | ${APPARELS}`, ICON_GROUP],
  ['/cal/sustainability', `Sustainability | ${APPARELS}`, ICON_GROUP],
  ['/cal/products', `Products | ${APPARELS}`, ICON_GROUP],
  ['/cal/buyers', `Buyers | ${APPARELS}`, ICON_GROUP],
  ['/cal/contact', `Contact | ${APPARELS}`, ICON_GROUP],

  ['/cza', ZIPPER, ICON_GROUP],
  ['/cza/about', `About Us | ${ZIPPER}`, ICON_GROUP],
  ['/cza/sustainability', `Sustainability | ${ZIPPER}`, ICON_GROUP],
  ['/cza/products', `Products | ${ZIPPER}`, ICON_GROUP],
  ['/cza/buyers', `Buyers | ${ZIPPER}`, ICON_GROUP],
  ['/cza/contact', `Contact | ${ZIPPER}`, ICON_GROUP],

  ['/cdl', DYEING, ICON_GROUP],
  ['/cdl/about', `About Us | ${DYEING}`, ICON_GROUP],
  ['/cdl/sustainability', `Sustainability | ${DYEING}`, ICON_GROUP],
  ['/cdl/products', `Products | ${DYEING}`, ICON_GROUP],
  ['/cdl/buyers', `Buyers | ${DYEING}`, ICON_GROUP],
  ['/cdl/contact', `Contact | ${DYEING}`, ICON_GROUP],

  ['/ccl', `${CCL} | ERP & Software Solutions`, ICON_CCL],
  ['/ccl/about', `About Us | ${CCL}`, ICON_CCL],
];

const metaFor = (pathname) => {
  const path = pathname.replace(/\/+$/, '') || '/';

  // Convince Computer detail pages: /ccl/product/:key, /ccl/service/:key, /ccl/tech/:key
  const m = path.match(/^\/ccl\/(product|service|tech)\/([^/]+)$/);
  if (m) {
    const [, kind, key] = m;
    const item = { product: PRODUCT_BY_KEY, service: SERVICE_BY_KEY, tech: TECH_BY_KEY }[kind][key];
    const name = item ? (item.title || item.name) : { product: 'Products', service: 'Services', tech: 'Technologies' }[kind];
    return [`${name} | ${CCL}`, ICON_CCL];
  }

  const hit = PAGES.find(([p]) => p === path);
  return hit ? [hit[1], hit[2]] : [GROUP, ICON_GROUP];
};

const setIcon = (href) => {
  const url = process.env.PUBLIC_URL + href;
  let links = document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]');
  if (!links.length) {
    const l = document.createElement('link');
    l.rel = 'icon';
    document.head.appendChild(l);
    links = [l];
  }
  links.forEach((l) => {
    l.type = 'image/png';
    l.href = url;
  });
};

function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, icon] = metaFor(pathname);
    document.title = title;
    setIcon(icon);
  }, [pathname]);
  return null;
}

export default PageMeta;
