import { Link } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";
import React from "react";
export function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(price);
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-link" aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
      </Link>
      <div className="product-card-body">
        <p className="eyebrow">{product.category}</p>
        <Link to={`/products/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-meta">
          <strong>{formatPrice(product.price)}</strong>
          <span>★ {product.rating}</span>
        </div>
        <button className="button button-small" onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </article>
  );
}
