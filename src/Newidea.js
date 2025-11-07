

import React, { useState } from 'react';
import axios from 'axios';

function Atoz() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/data', formData);
      alert('Data sent successfully!');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    
    <form onSubmit={handleSubmit}>
    <img src='main5.js'></img>
      <input name="name" onChange={handleChange} placeholder="Name" />
      <input name="email" onChange={handleChange} placeholder="Email" />
      <input name="phone" onChange={handleChange} placeholder="Phone" />
      <input name="quantity" onChange={handleChange} placeholder="Quantity" />
      <button type="submit">Submit</button>
    </form>
  );
}

export default Atoz;
