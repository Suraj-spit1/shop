import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data/products.js";

export default function Products() {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("5000");
  const categories = ["All", ...new Set(products.map(product => product.category))];

  const filteredProducts = useMemo(() => products.filter(product =>
    (category === "All" || product.category === category) && product.price <= Number(maxPrice)
  ), [category, maxPrice]);

  return (
    <section className="section">
      <div className="page-heading">
        <p className="eyebrow">THE COLLECTION</p>
        <h1>All products</h1>
        <p>Find something useful, thoughtful, or just right for you.</p>
      </div>
      <div className="filters">
        <label>Category
          <select value={category} onChange={event => setCategory(event.target.value)}>
            {categories.map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>Maximum price: ₹{Number(maxPrice).toLocaleString("en-IN")}
          <input type="range" min="300" max="5000" step="100" value={maxPrice} onChange={event => setMaxPrice(event.target.value)} />
        </label>
        <button className="button button-secondary" onClick={() => { setCategory("All"); setMaxPrice("5000"); }}>Reset filters</button>
      </div>
      <p className="result-count">{filteredProducts.length} product(s) found</p>
      {filteredProducts.length ? (
        <div className="product-grid">{filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}</div>
      ) : <div className="empty-state"><h2>No products found</h2><p>Try increasing the maximum price or changing the category.</p></div>}
    </section>
  );
}
