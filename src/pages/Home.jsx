import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data/products.js";
import React from "react";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow light">YOUR EVERYDAY STORE</p>
          <h1>Good finds.<br /><span>Great prices.</span></h1>
          <p>Discover useful essentials for your work, home, and everyday adventures.</p>
          <Link to="/products" className="button button-light">Explore products</Link>
        </div>
        <div className="hero-badge"><span>NEW</span><strong>Everyday<br />essentials</strong></div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">HANDPICKED FOR YOU</p><h2>Featured products</h2></div>
          <Link to="/products" className="text-link">View all products →</Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
      <section className="promo-strip">
        <div><p className="eyebrow light">SHOP WITH EASE</p><h2>Your next favourite thing is waiting.</h2></div>
        <Link to="/products" className="button button-outline-light">Browse the collection</Link>
      </section>
    </>
  );
}
