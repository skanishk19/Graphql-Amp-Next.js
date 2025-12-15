//  Create a simple theme toggle (light/dark mode) using the Context API. The theme 
// state should be shared across multiple components.

import React, { createContext, useContext, useState } from "react";
import "./styles.css";


const ThemeContext = createContext();


function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value = { theme, toggleTheme };

  return (
    <ThemeContext.Provider value={value}>
      <div className={theme}>{children}</div>
    </ThemeContext.Provider>
  );
}


function Navbar() {
  const { theme } = useContext(ThemeContext);

  return <h2>Current Theme: {theme}</h2>;
}


function ThemeToggleButton() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme}>Toggle Theme</button>
  );
}


export default function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <ThemeToggleButton />
    </ThemeProvider>
  );
}