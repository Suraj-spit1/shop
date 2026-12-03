import { Link } from "react-router-dom";
import { formatPrice } from "../components/ProductCard.jsx";

export default function OrderConfirmation() {
  let order = null;
  try {
    order = JSON.parse(sessionStorage.getItem("lab6-last-order"));
  } catch {
    order = null;
  }

  if (!order) {
    return <section className="section empty-state"><h1>No recent order found</h1><p>Place an order first to see its confirmation here.</p><Link to="/products" className="button">Continue shopping</Link></section>;
  }

  return (
    <section className="section confirmation-wrap">
      <div className="confirmation-icon">✓</div>
      <p className="eyebrow">ORDER PLACED</p>
      <h1>Thank you, {order.customer.fullName}!</h1>
      <p className="confirmation-lead">Your order has been placed successfully.</p>
      <div className="confirmation-card">
        <div className="confirmation-top"><div><span className="muted">Order number</span><strong>{order.id}</strong></div><div><span className="muted">Order date</span><strong>{order.date}</strong></div></div>
        <h2>Order summary</h2>
        {order.items.map(item => <div className="summary-row" key={item.id}><span>{item.name} × {item.quantity}</span><span>{formatPrice(item.price * item.quantity)}</span></div>)}
        <div className="summary-row"><span>Payment method</span><span>{order.payment === "COD" ? "Cash on Delivery" : order.payment}</span></div>
        <div className="summary-row summary-total"><strong>Total</strong><strong>{formatPrice(order.total)}</strong></div>
        <hr />
        <h2>Shipping information</h2>
        <p>{order.customer.fullName}<br />{order.customer.address}<br />{order.customer.city} — {order.customer.pincode}<br />{order.customer.phone}<br />{order.customer.email}</p>
      </div>
      <Link to="/products" className="button">Continue shopping</Link>
    </section>
  );
}
