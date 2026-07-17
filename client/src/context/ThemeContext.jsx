import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("studyhub_theme") || "dark";
  });

  useEffect(() => {
    localStorage.setItem("studyhub_theme", theme);

    document.body.setAttribute("data-theme", theme);

    if (theme === "dark") {
      document.body.style.background = "#0f172a";
      document.body.style.color = "#ffffff";
    } else {
      document.body.style.background = "#f8fafc";
      document.body.style.color = "#0f172a";
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === "dark" ? "light" : "dark"
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  return useContext(ThemeContext);
};

export default ThemeContext;