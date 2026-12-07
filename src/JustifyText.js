import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/*
 * Site-wide justified text.
 * Protita paragraph (p, li, blockquote) er original alignment dekhe:
 *   left/start  -> justify
 *   center      -> justify + last line center (centered design thik thake)
 *   right/other -> jemon chilo temon
 * Single-line text ager motoi dekhay, multi-line description dui pashe shoman hoy.
 * Screen resize hole abar hisab kore, tai responsive media query o kaj kore.
 */
const SELECTOR = 'p, li, blockquote';
const LEFT = ['left', 'start'];
const CENTER = ['center', '-webkit-center'];

function justifyElement(el) {
  // Ager inline style soriye CSS er asol alignment pori
  el.style.removeProperty('text-align');
  el.style.removeProperty('text-align-last');
  const align = window.getComputedStyle(el).textAlign;

  if (LEFT.includes(align)) {
    el.style.setProperty('text-align', 'justify');
  } else if (CENTER.includes(align)) {
    el.style.setProperty('text-align', 'justify');
    el.style.setProperty('text-align-last', 'center');
  }
}

function justifyAll(root = document.getElementById('root')) {
  if (!root) return;
  root.querySelectorAll(SELECTOR).forEach(justifyElement);
}

export default function JustifyText() {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.getElementById('root');
    let frame = null;
    const schedule = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => justifyAll(root));
    };

    schedule();

    // Notun content render hole (slider, tab, mobile card ityadi)
    const observer = new MutationObserver((mutations) => {
      if (mutations.some((m) => m.addedNodes.length > 0)) schedule();
    });
    observer.observe(root, { childList: true, subtree: true });

    // Media query change hole alignment abar hisab
    window.addEventListener('resize', schedule);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
