import { NavLink } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";
import React from "react";
export default function Header() {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink to="/" className="brand">ShopEase<span>.</span></NavLink>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/cart" className="cart-link">Cart <span className="cart-count">{itemCount}</span></NavLink>
        </nav>
      </div>
    </header>
  );
}
