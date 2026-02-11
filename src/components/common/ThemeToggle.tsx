import React from "react";
import themeIcon from "../../assets/theme.png";
import type { ThemeProps } from "../../types";

/**
 * ThemeToggle Component
 *
 * A reusable button component for toggling between light and dark themes.
 * Displays a theme icon that changes opacity on hover.
 *
 * @param theme - Current theme ("light" or "dark")
 * @param setTheme - Function to update the theme
 */
const ThemeToggle: React.FC<ThemeProps> = ({ theme, setTheme }) => {
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <button
      onClick={toggleTheme}
      className="btn-theme-toggle"
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      aria-label="Toggle theme"
    >
      <img src={themeIcon} alt="Theme" className="theme-icon" />
    </button>
  );
};

export default ThemeToggle;
