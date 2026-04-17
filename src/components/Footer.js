import React from "react";

function Footer() {
  return (
    <div className="bg-dark text-white mt-5 p-4">
      <div className="container">
        <div className="row">

          <div className="col-md-4">
            <h5>Amrut Energy</h5>
            <p>Providing sustainable solar solutions across India.</p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white">Home</a></li>
              <li><a href="/products" className="text-white">Products</a></li>
              <li><a href="/contact" className="text-white">Contact</a></li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5>Contact</h5>
            <p>Email: info@amrutenergy.com</p>
            <p>Phone: +91 9876543210</p>
          </div>

        </div>

        <hr />

        <p className="text-center">© 2026 Amrut Energy. All rights reserved.</p>
      </div>
    </div>
  );
}

export default Footer;