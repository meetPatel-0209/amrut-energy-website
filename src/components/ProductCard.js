import React from "react";
import "../assets/styles/product.css";

function ProductCard({ title, description }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card product-card h-100 text-center p-3">
        <h5 className="mt-2">{title}</h5>
        <p>{description}</p>
        <button className="btn btn-outline-success">
          Enquire Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;