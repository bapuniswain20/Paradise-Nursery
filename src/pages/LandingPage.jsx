import React from "react";
import { Link } from "react-router-dom";
import "../styles/LandingPage.css";

const LandingPage = () => {
  return (
    <div className="landing-container">
      <div className="overlay">
        <h1>Welcome to Paradise Nursery</h1>
        <p>Your one-stop shop for beautiful houseplants 🌿</p>
        <Link to="/products" className="btn">Get Started</Link>
      </div>
    </div>
  );
};

export default LandingPage;
