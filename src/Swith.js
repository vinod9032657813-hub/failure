


import React, { useState } from "react";
import ImagePage from "./Imagepage";
import FormPage from "./Formpage";

function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      {!showForm ? (
        <ImagePage onImageClick={() => setShowForm(true)} />
      ) : (
        <FormPage onBack={() => setShowForm(false)} />
      )}
    </div>
  );
}

export default App;
