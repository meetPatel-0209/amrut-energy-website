import React from "react";
import ProductCard from "../components/ProductCard";

function Products() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Our Products</h2>

      <div className="row" data-aos="fade-up">
        <ProductCard 
          title="Solar Water Pump"
          description="Efficient solar-powered pumps for agriculture."
        />

        <ProductCard 
          title="Solar Panels"
          description="High-quality solar panels for homes and industries."
        />

        <ProductCard 
          title="Solar Street Lights"
          description="Energy-saving lighting solutions for streets."
        />
      </div>
    </div>
  );
}

export default Products;