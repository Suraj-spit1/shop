import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";
import { formatPrice } from "../components/ProductCard.jsx";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", address: "", city: "", pincode: "", payment: "COD" });
  const [error, setError] = useState("");

  if (!cart.length) {
    return <section className="section empty-state"><h1>Nothing to checkout</h1><p>Your cart is empty.</p><Link to="/products" className="button">Browse products</Link></section>;
  }

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function submitOrder(event) {
    event.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim() || !form.pincode.trim()) {
      setError("Please complete all shipping fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!/^\d{10}$/.test(form.phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (!/^\d{6}$/.test(form.pincode)) {
      setError("Enter a valid 6-digit PIN code.");
      return;
    }

    const order = {
      id: `SE${Date.now().toString().slice(-8)}`,
      date: new Date().toLocaleString("en-IN"),
      customer: form,
      items: cart,
      total,
      payment: form.payment
    };
    sessionStorage.setItem("lab6-last-order", JSON.stringify(order));
    clearCart();
    navigate("/order-confirmation");
  }

  return (
    <section className="section">
      <div className="page-heading"><p className="eyebrow">ALMOST YOURS</p><h1>Checkout</h1><p>Enter your shipping details to place the order.</p></div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submitOrder} noValidate>
          <h2>Shipping information</h2>
          {error && <div className="form-error" role="alert">{error}</div>}
          <label>Full name<input name="fullName" value={form.fullName} onChange={updateField} placeholder="Enter your full name" /></label>
          <div className="form-row">
            <label>Email address<input type="email" name="email" value={form.email} onChange={updateField} placeholder="you@example.com" /></label>
            <label>Mobile number<input inputMode="numeric" name="phone" value={form.phone} onChange={updateField} placeholder="10-digit number" maxLength="10" /></label>
          </div>
          <label>Street address<input name="address" value={form.address} onChange={updateField} placeholder="House number, street, area" /></label>
          <div className="form-row">
            <label>City<input name="city" value={form.city} onChange={updateField} placeholder="Your city" /></label>
            <label>PIN code<input inputMode="numeric" name="pincode" value={form.pincode} onChange={updateField} placeholder="6-digit PIN code" maxLength="6" /></label>
          </div>
          <h2 className="payment-heading">Payment method</h2>
          <label className="payment-option"><input type="radio" name="payment" value="COD" checked={form.payment === "COD"} onChange={updateField} /> Cash on Delivery (COD)</label>
          <p className="muted small-text">This classroom demo supports Cash on Delivery only. No real payment is processed.</p>
          <button type="submit" className="button full-width">Place order · {formatPrice(total)}</button>
        </form>
        <aside className="summary-card">
          <h2>Your order</h2>
          {cart.map(item => <div className="summary-row" key={item.id}><span>{item.name} × {item.quantity}</span><span>{formatPrice(item.price * item.quantity)}</span></div>)}
          <div className="summary-row"><span>Delivery</span><span className="free-label">FREE</span></div>
          <div className="summary-row summary-total"><strong>Total</strong><strong>{formatPrice(total)}</strong></div>
        </aside>
      </div>
    </section>
  );
}
