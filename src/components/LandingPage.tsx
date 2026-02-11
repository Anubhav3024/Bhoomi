import React, { useState, useEffect } from "react";
import "./LandingPage.css";
import farmer1 from "../assets/landing/farmer1.jpg";
import farmer2 from "../assets/landing/farmer2.jpg";
import farmer3 from "../assets/landing/farmer3.png";
import Header from "./common/Header";
import type { Theme, UserRole } from "../types";
import { IMAGE_ROTATION_INTERVAL } from "../constants";

interface LandingPageProps {
  onGetStarted: (role: UserRole) => void;
  onAboutUs: () => void;
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
}

const LandingPage: React.FC<LandingPageProps> = ({
  onGetStarted,
  onAboutUs,
  theme,
  setTheme,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Use local farmer images
  const farmerImages = [farmer1, farmer2, farmer3];

  // Rotate farmer images using constant interval
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === farmerImages.length - 1 ? 0 : prevIndex + 1,
      );
    }, IMAGE_ROTATION_INTERVAL);

    return () => clearInterval(interval);
  }, [farmerImages.length]);

  return (
    <div className="landing-container">
      {/* Reusable Header Component */}
      <Header
        showAboutUs={true}
        onAboutUs={onAboutUs}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Hero Section */}
      <main className="hero-section">
        <div className="hero-content">
          {/* Left Content */}
          <div className="hero-text">
            <h1 className="hero-title">
              Smart Agriculture Solutions for Farmers
            </h1>
            <p className="hero-description">
              A one-stop web app for farmers to find solutions for their crops,
              learn how to grow and sell, access tutorials, increase income,
              learn about schemes, farming chat bot, and join a community of
              fellow farmers.
            </p>
            <div className="hero-buttons">
              <button
                className="btn-pushable btn-farmer"
                onClick={() => onGetStarted("farmer")}
              >
                <span className="btn-shadow"></span>
                <span className="btn-edge"></span>
                <div className="btn-front">
                  <span className="btn-icon">🚜</span>
                  <span>I am a Farmer</span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    style={{ width: "20px", height: "20px", marginLeft: "4px" }}
                    className="arrow-icon"
                  >
                    <path
                      clipRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      fillRule="evenodd"
                    />
                  </svg>
                </div>
              </button>

              <button
                className="btn-pushable btn-consumer"
                onClick={() => onGetStarted("consumer")}
              >
                <span className="btn-shadow"></span>
                <span className="btn-edge"></span>
                <div className="btn-front">
                  <span className="btn-icon">🛒</span>
                  <span>I am a Consumer</span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    style={{ width: "20px", height: "20px", marginLeft: "4px" }}
                    className="arrow-icon"
                  >
                    <path
                      clipRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      fillRule="evenodd"
                    />
                  </svg>
                </div>
              </button>
            </div>
          </div>

          {/* Right Content - Rotating Farmer Images */}
          <div className="hero-image-container">
            <div className="hero-image-wrapper">
              {farmerImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Farmer ${index + 1}`}
                  className={`hero-image ${
                    index === currentImageIndex ? "active" : ""
                  }`}
                />
              ))}
            </div>
            <div className="hero-image-overlay"></div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Bhoomi Platform</h3>
            <p>Empowering Farmers, Growing Solutions</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#features">Features</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li>
                <a href="#tutorials">Tutorials</a>
              </li>
              <li>
                <a href="#schemes">Schemes</a>
              </li>
              <li>
                <a href="#community">Community</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: info@bhoomi.com</p>
            <p>Phone: +91 1234567890</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Bhoomi Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
