import { createRoot } from 'react-dom/client'
import './index.css';
import App from './App.js'
import { BrowserRouter } from 'react-router-dom';

// basename = package.json "homepage" er path (root e deploy korle "" hobe).
// Subfolder e deploy korle (jemon /new) shob route automatically oi folder er niche kaj korbe.
const basename = process.env.PUBLIC_URL || '/';

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={basename}>
    <App />
  </BrowserRouter>
)
