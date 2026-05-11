import React, { useEffect, useState } from "react";

const DarkMode = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.body.style.backgroundColor = "black";
      document.body.style.color = "white";
    } else {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  }, [dark]);

  return (
    <div>
      <h1>Dark Mode Example</h1>

      <button onClick={() => setDark(!dark)}>
        Change Theme
      </button>
    </div>
  );
};

export default DarkMode;