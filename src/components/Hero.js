import React from "react";
import heroImg from "../assets/images/hero.jpg";

function Hero() {
  return (
    <div
      style={{
        backgroundImage: `url(${heroImg})`,
        height: "90vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.6)",
          padding: "30px",
          borderRadius: "10px",
          textAlign: "center",
          color: "white",
        }}
      >
        <h1 className="display-4">Powering India with Solar Energy</h1>
        <p className="lead">
          Affordable & Sustainable Solar Solutions for Farmers & Industries
        </p>
        <button className="btn btn-success mt-3">Get a Quote</button>
      </div>
    </div>
  );
}

export default Hero;