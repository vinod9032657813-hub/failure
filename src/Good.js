

import React from "react";
import { BrowserRouter as Router, Route, Routes, useNavigate,useRef } from "react-router-dom";
import FormPage from "./Good2";
import Good2 from "./Good2";

function Good() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Click the image to order</h1>
      <img
        src="https://via.placeholder.com/300"
        alt="Product"
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/form")}
      />
    </div>
  );
}

export default function As() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Good />} />
        <Route path="/form" element={<Good2 />} />
      </Routes>
    </Router>
  );
}
