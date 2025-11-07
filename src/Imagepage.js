
import React from "react";

export default function ImagePage({ onImageClick }) {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Click the image to go to the form</h1>
      <img
        src="image5.jpg"
        alt="Click Me"
        style={{ cursor: "pointer" }}
        onClick={onImageClick}
      />
    </div>
  );
}
