import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import JustifyText from './JustifyText.js';
import PageMeta from './PageMeta.js';
import Splash from './Splash.jsx';
import PageTransition, { usePageTransition } from './PageTransition.jsx';
import Home from './pages/home/home.jsx';
import About from './pages/about/about.jsx';
import Companies from './pages/company/companies.jsx';
import Sustainability from './pages/sustainability/sustainability.jsx';
import Contact from './pages/home/contact.jsx'
import Product from './pages/products/products.jsx';
import Apparels from './pages/apparels/apparels.jsx';
import AboutApparels from './pages/apparels/aabout.jsx';
import SustainabilityApparels from './pages/apparels/asustainability.jsx';
import Zippers from './pages/zippers/zippers.jsx';
import AboutZipper from './pages/zippers/zabout.jsx';
import SustainabilityZipper from './pages/zippers/zsustainability.jsx';
import Dyeing from './pages/dyeing/dyeing.jsx';
import AboutDyeing from './pages/dyeing/dabout.jsx';
import SustainabilityDyeing from './pages/dyeing/dsustainability.jsx';
import Products from './pages/zippers/zproducts.jsx';
import Buyers from './pages/zippers/zbuyers.jsx';
import Aproducts from './pages/apparels/aproducts.jsx';
import Abuyers from './pages/apparels/abuyers.jsx';
import Dproducts from './pages/dyeing/dproducts.jsx';
import Dbuyers from './pages/dyeing/dbuyers.jsx';
import Acontact from './pages/apparels/acontact.jsx'
import Zcontact from './pages/zippers/zcontact.jsx'
import Dcontact from './pages/dyeing/dcontact.jsx'
import Computer from './pages/computer/computer.jsx';
import ComputerProduct from './pages/computer/computerProduct.jsx';
import ComputerTech from './pages/computer/computerTech.jsx';
import ComputerService from './pages/computer/computerService.jsx';
import ComputerAbout from './pages/computer/computerAbout.jsx';
import './pages/spacing.css'; // shob page CSS er pore thakte hobe

// Purono company URL -> notun company-code URL (cal / cza / cdl)
const LEGACY_PATHS = {
  '/apparels': '/cal',
  '/aproducts': '/cal/products',
  '/abuyers': '/cal/buyers',
  '/acontact': '/cal/contact',
  '/zippers': '/cza',
  '/zproducts': '/cza/products',
  '/zbuyers': '/cza/buyers',
  '/zcontact': '/cza/contact',
  '/dyeing': '/cdl',
  '/dproducts': '/cdl/products',
  '/dbuyers': '/cdl/buyers',
  '/dcontact': '/cdl/contact',
};

// Page change hole top e scroll kore (transition er window bondho thakar somoy)
function ScrollToTop({ pathname }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Purono /computer link gulo notun /ccl e pathay
function LegacyCcl({ kind }) {
  const { key } = useParams();
  const { hash } = useLocation();
  return <Navigate to={kind ? `/ccl/${kind}/${key}` : `/ccl${hash}`} replace />;
}

function App() {
  // shown = je page ta ekhon dekhano hocche; window bondho hole notun page e bodlay
  const { shown, stage, target } = usePageTransition();
  return (
    <>
    <Splash />
    <PageTransition stage={stage} target={target} />
    <ScrollToTop pathname={shown.pathname} />
    <JustifyText />
    <PageMeta />
    <Routes location={shown}>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/companies" element={<Companies/>}/>
      <Route path="/sustainability" element={<Sustainability/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/products" element={<Product/>}/>
      <Route path="/ccl" element={<Computer/>}/>
      <Route path="/ccl/about" element={<ComputerAbout/>}/>
      <Route path="/ccl/product/:key" element={<ComputerProduct/>}/>
      <Route path="/ccl/tech/:key" element={<ComputerTech/>}/>
      <Route path="/ccl/service/:key" element={<ComputerService/>}/>
      <Route path="/computer" element={<LegacyCcl/>}/>
      <Route path="/computer/product/:key" element={<LegacyCcl kind="product"/>}/>
      <Route path="/computer/tech/:key" element={<LegacyCcl kind="tech"/>}/>
      <Route path="/computer/service/:key" element={<LegacyCcl kind="service"/>}/>
      {/* Convince Apparels Ltd. (CAL) */}
      <Route path="/cal" element={<Apparels/>}/>
      <Route path="/cal/about" element={<AboutApparels/>}/>
      <Route path="/cal/sustainability" element={<SustainabilityApparels/>}/>
      <Route path="/cal/products" element={<Aproducts/>}/>
      <Route path="/cal/buyers" element={<Abuyers/>}/>
      <Route path="/cal/contact" element={<Acontact/>}/>
      {/* Convince Zipper & Accessories Ltd. (CZA) */}
      <Route path="/cza" element={<Zippers/>}/>
      <Route path="/cza/about" element={<AboutZipper/>}/>
      <Route path="/cza/sustainability" element={<SustainabilityZipper/>}/>
      <Route path="/cza/products" element={<Products/>}/>
      <Route path="/cza/buyers" element={<Buyers/>}/>
      <Route path="/cza/contact" element={<Zcontact/>}/>
      {/* Convince Dyeing Industries Ltd. (CDL) */}
      <Route path="/cdl" element={<Dyeing/>}/>
      <Route path="/cdl/about" element={<AboutDyeing/>}/>
      <Route path="/cdl/sustainability" element={<SustainabilityDyeing/>}/>
      <Route path="/cdl/products" element={<Dproducts/>}/>
      <Route path="/cdl/buyers" element={<Dbuyers/>}/>
      <Route path="/cdl/contact" element={<Dcontact/>}/>
      {/* Purono URL (bookmark / share kora link) notun URL e redirect */}
      {Object.entries(LEGACY_PATHS).map(([from, to]) => (
        <Route key={from} path={from} element={<Navigate to={to} replace />} />
      ))}
      {/* Unknown URL hole home e pathabe (blank / 404 page dekhabe na) */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  );
}

export default App;