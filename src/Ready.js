

import React, { useState } from "react";
import axios from "axios";
import Newidea from './Newidea'

function Ready() {
  const [showForm, setShowForm] = useState(false);
  

  const handleImageClick = () => {
    setShowForm(true);
  };

  
  

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {/* Image */}
      <img
        src="image8.jpg"
        alt="click me"
        onClick={handleImageClick}
        style={{ cursor: "pointer" }}
      />

      {/* Form */}
      {showForm && (
     <Newidea/>
       
        
      )}
      
    </div>
  );
}

export default Ready;
