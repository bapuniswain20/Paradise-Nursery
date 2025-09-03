import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "../styles/Header.css";

const Header = () => {
  const { totalItems } = useContext(CartContext);

  return (
    <header className="header">
      <h2>🌱 Paradise Nursery</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">
          🛒 Cart ({totalItems})
        </Link>
      </nav>
    </header>
  );
};

export default Header;
