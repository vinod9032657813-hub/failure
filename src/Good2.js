

import React, { useState } from "react";

export default function Good2 () {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    quantity: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await fetch("http://localhost:5000/api/form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Order submitted successfully!");
        setForm({ name: "", email: "", phone: "", quantity: "" });
      } else {
        setMessage("❌ " + data.error);
      }
    } catch (err) {
      setMessage("❌ Error submitting form");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Order Form</h2>
      <form onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left" }}>
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required /><br /><br />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required /><br /><br />
        <input type="text" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required /><br /><br />
        <input type="number" name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} required /><br /><br />
        <button type="submit">Submit</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

