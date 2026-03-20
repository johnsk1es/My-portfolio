import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize theme on component mount (runs only once)
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    let shouldBeDark = false;

    if (savedTheme !== null) {
      // If theme is explicitly saved, use that
      shouldBeDark = savedTheme === "dark";
    } else {
      // Otherwise start with light mode (default)
      shouldBeDark = false;
      localStorage.setItem("theme", "light");
    }

    setIsDark(shouldBeDark);
    applyTheme(shouldBeDark);
    setIsLoaded(true);
  }, []);

  const applyTheme = (dark) => {
    const htmlElement = document.documentElement;
    if (dark) {
      htmlElement.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      htmlElement.classList.remove("dark");
      document.body.classList.remove("dark");
    }
  };

  // Sync theme changes to DOM and localStorage
  useEffect(() => {
    if (isLoaded) {
      applyTheme(isDark);
      localStorage.setItem("theme", isDark ? "dark" : "light");
    }
  }, [isDark, isLoaded]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
