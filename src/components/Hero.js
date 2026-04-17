import React from "react";
import "../assets/styles/hero.css";

function Hero() {
  return (
    <div className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Powering India with Solar Energy</h1>
          <p>
            Affordable & Sustainable Solar Solutions for Farmers & Industries
          </p>
          <button className="btn btn-success mt-3 px-4 py-2">
            Get a Quote
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;