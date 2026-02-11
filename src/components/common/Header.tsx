import React from "react";
import "./Header.css";
import logo from "../../assets/logo.png";
import ThemeToggle from "./ThemeToggle";
import type { HeaderProps } from "../../types";
import { APP_NAME } from "../../constants";

/**
 * Header Component
 *
 * A reusable header component used across multiple pages.
 * Displays the app logo, name, navigation buttons, and theme toggle.
 *
 * @param showAboutUs - Whether to show the "About Us" button
 * @param showHome - Whether to show the "Home" button
 * @param onAboutUs - Callback when "About Us" is clicked
 * @param onHome - Callback when "Home" is clicked
 * @param theme - Current theme
 * @param setTheme - Function to update theme
 */
const Header: React.FC<HeaderProps> = ({
  showAboutUs = false,
  showHome = false,
  onAboutUs,
  onHome,
  theme,
  setTheme,
}) => {
  return (
    <header className="landing-header">
      <div className="header-content">
        <div className="logo-container">
          <img src={logo} alt="Bhoomi Logo" className="header-logo" />
          <h1 className="logo">{APP_NAME}</h1>
        </div>
        <div className="header-actions">
          {showAboutUs && onAboutUs && (
            <button className="btn-about" onClick={onAboutUs}>
              About Us
            </button>
          )}
          {showHome && onHome && (
            <button className="btn-home" onClick={onHome}>
              Home
            </button>
          )}
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
      </div>
    </header>
  );
};

export default Header;
