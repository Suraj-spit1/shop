import { Link, useParams } from "react-router-dom";
import { products } from "../data/products.js";
import { formatPrice } from "../components/ProductCard.jsx";
import { useCart } from "../state/CartContext.jsx";

export default function ProductDetails() {
  const { productId } = useParams();
  const product = products.find(item => item.id === productId);
  const { addToCart } = useCart();

  if (!product) {
    return <section className="section empty-state"><h1>Product not found</h1><p>This product may have been removed or the link is incorrect.</p><Link to="/products" className="button">Back to products</Link></section>;
  }

  return (
    <section className="section">
      <Link to="/products" className="text-link">← Back to products</Link>
      <div className="details-layout">
        <img src={product.image} alt={product.name} className="details-image" />
        <div className="details-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <div className="rating">★ {product.rating} <span>Customer rating</span></div>
          <p className="details-price">{formatPrice(product.price)}</p>
          <p className="details-description">{product.description}</p>
          <p className="stock-note">✓ Available to order</p>
          <button className="button" onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </section>
  );
}
