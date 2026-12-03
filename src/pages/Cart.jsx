import { Link } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";
import { formatPrice } from "../components/ProductCard.jsx";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, total, itemCount } = useCart();

  if (!cart.length) {
    return <section className="section empty-state"><div className="empty-icon">🛍️</div><h1>Your cart is empty</h1><p>Explore the collection and add something you like.</p><Link to="/products" className="button">Start shopping</Link></section>;
  }

  return (
    <section className="section">
      <div className="page-heading"><p className="eyebrow">YOUR SELECTION</p><h1>Shopping cart</h1><p>{itemCount} item(s) in your cart</p></div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info"><h3>{item.name}</h3><p>{formatPrice(item.price)}</p><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></div>
              <div className="quantity-control">
                <button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                <span>{item.quantity}</span>
                <button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <strong className="line-total">{formatPrice(item.price * item.quantity)}</strong>
            </article>
          ))}
        </div>
        <aside className="summary-card">
          <h2>Order summary</h2>
          <div className="summary-row"><span>Items</span><span>{itemCount}</span></div>
          <div className="summary-row"><span>Delivery</span><span className="free-label">FREE</span></div>
          <div className="summary-row summary-total"><strong>Total</strong><strong>{formatPrice(total)}</strong></div>
          <Link to="/checkout" className="button full-width">Proceed to checkout</Link>
          <Link to="/products" className="continue-link">Continue shopping</Link>
        </aside>
      </div>
    </section>
  );
}
