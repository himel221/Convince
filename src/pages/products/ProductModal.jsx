import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { IMG, quoteUrl } from './productsData.js';
import '../corporate.css';
import './product-modal.css';

/* Product er chobi; chobi na thakle (software) icon diye art */
export const ProductArt = ({ product, className = '' }) => (
  product.img ? (
    <img src={IMG(product.img)} alt={product.name} loading="lazy" className={className} />
  ) : (
    <div className={`pd-art ${className}`} aria-hidden="true">
      <i className={`fas ${product.icon || 'fa-cube'}`} />
    </div>
  )
);

export const openQuote = (product) => window.open(quoteUrl(product), '_blank', 'noopener,noreferrer');

/*
 * Product details popup. Products page ar Home page duita-i ekhan theke dekhay.
 * body te portal kore bosano hoy, jate page er animation (transform) er bhitore thakleo
 * popup puro screen jure thik jaygay thake.
 * product = je product dekhabe (null hole kichu dekhay na), onClose = bondho korar function
 */
const ProductModal = ({ product, onClose }) => {
  // Khola thakle: Esc e bondho, pichoner page scroll bondho
  useEffect(() => {
    if (!product) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [product, onClose]);

  if (!product) return null;

  return createPortal(
    <div className="pd-modal" role="dialog" aria-modal="true" aria-label={product.name} onClick={onClose}>
      <div className="pd-modal__box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="pd-modal__close" onClick={onClose} aria-label="Close">
          <i className="fas fa-xmark" />
        </button>
        <div className="pd-modal__media">
          <ProductArt product={product} className="pd-modal__img" />
        </div>
        <div className="pd-modal__body">
          <span className="pd-card__cat"><i className={`fas ${product.categoryIcon}`} /> {product.categoryName}</span>
          <h3>{product.name}</h3>
          <span className="pd-modal__code">Product code: {product.code}</span>
          <p>{product.long || product.description}</p>
          <h4>Key features</h4>
          <ul className="pd-modal__list">
            {(product.allFeatures || product.features).map((f) => (
              <li key={f}><i className="fas fa-check" /> {f}</li>
            ))}
          </ul>
          <div className="pd-modal__company">
            <i className="fas fa-building" /> Manufactured by <strong>{product.company}</strong>
          </div>
          <div className="pd-modal__actions">
            <button type="button" className="cg-btn cg-btn--dark" onClick={() => openQuote(product)}>
              Request Quote <i className="fas fa-arrow-right" />
            </button>
            <button type="button" className="cg-btn cg-btn--outline" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ProductModal;
