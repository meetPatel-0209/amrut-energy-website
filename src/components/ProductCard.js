import React from "react";

function ProductCard({ title, description }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow">
        <div className="card-body text-center">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
          <button className="btn btn-success">Enquire Now</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;