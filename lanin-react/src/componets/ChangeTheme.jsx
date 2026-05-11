import React, { useState } from "react";
import "./ChangeTheme.css";

const ChangeTheme = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "container dark" : "container light"}>
      <h1>{darkMode ? "Dark Theme" : "Light Theme"}</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        Change Theme
      </button>
    </div>
  );
};

export default ChangeTheme;