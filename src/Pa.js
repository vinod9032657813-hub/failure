


import React, { useState } from "react";
import ImagePage from "./Imagepage";
import FormPage from "./Formpage";

export default function Pa() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      {showForm ? (
        <FormPage goBack={() => setShowForm(false)} />
      ) : (
        <ImagePage goToForm={() => setShowForm(true)} />
      )}
    </>
  );
}
