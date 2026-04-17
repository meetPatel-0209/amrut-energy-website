import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!");
    console.log(form);
  };

  return (
    <div className="container mt-5" data-aos="zoom-in">
      <h2 className="text-center mb-4">Contact Us</h2>

      <form onSubmit={handleSubmit} className="col-md-6 mx-auto">

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          className="form-control mb-3"
          onChange={handleChange}
          required
        ></textarea>

        <button className="btn btn-success w-100">Submit</button>

      </form>
    </div>
  );
}

export default Contact;