import React from "react";
import "./AboutUs.css";
import Header from "./common/Header";
import type { Theme } from "../types";

interface AboutUsProps {
  onBack: () => void;
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
}

const AboutUs: React.FC<AboutUsProps> = ({ onBack, theme, setTheme }) => {
  return (
    <div className="about-us-container">
      {/* Reusable Header Component */}
      <Header
        showHome={true}
        onHome={onBack}
        theme={theme}
        setTheme={setTheme}
      />

      <main className="about-content">
        {/* Hero Title */}
        <section className="hero-section">
          <h1 className="main-heading">About Us</h1>
          <h2 className="hero-quote">
            "Empowering Farmers. Connecting Communities."
          </h2>
        </section>

        {/* Who We Are */}
        <div className="info-card">
          <div className="info-card-header">
            <span className="card-icon">🌱</span>
            <h3>Who We Are</h3>
          </div>
          <div className="info-card-content">
            <p>
              Bhoomi is a digital platform built to support farmers and
              consumers by solving real problems faced during farming—from seed
              to sale.
            </p>
            <p>
              We bridge the gap between technology and agriculture, making
              farming smarter, more profitable, and accessible to
              everyone—especially in local languages.
            </p>
          </div>
        </div>

        {/* Mission */}
        <div className="info-card">
          <div className="info-card-header">
            <span className="card-icon">🚜</span>
            <h3>Our Mission</h3>
          </div>
          <div className="info-card-content">
            <p>
              To empower farmers with the right information, tools, and market
              access so they can:
            </p>
            <ul>
              <li>Reduce losses</li>
              <li>Increase income</li>
              <li>Make informed decisions</li>
              <li>Build a strong farming community</li>
            </ul>
          </div>
        </div>

        {/* Problems Solved */}
        <div className="info-card">
          <div className="info-card-header">
            <span className="card-icon">🌍</span>
            <h3>What Problems We Solve</h3>
          </div>
          <div className="info-card-content">
            <p>
              Farmers face many challenges every day. Bhoomi is designed to
              tackle them all in one place:
            </p>
            <ul>
              <li>✔ Buying farming essentials at fair prices</li>
              <li>✔ Selling crops directly to buyers</li>
              <li>✔ Real-time weather & climate updates</li>
              <li>✔ Latest government subsidies & schemes</li>
              <li>✔ Market price comparison</li>
              <li>✔ Soil & land health guidance</li>
              <li>✔ Community support & expert advice</li>
              <li>✔ Instant help through AI Chatbot</li>
              <li>✔ Full platform available in local languages</li>
            </ul>
          </div>
        </div>

        {/* For Farmers */}
        <div className="info-card">
          <div className="info-card-header">
            <span className="card-icon">🧑‍🌾</span>
            <h3>For Farmers</h3>
          </div>
          <div className="info-card-content">
            <ul>
              <li>Easy access to trusted sellers</li>
              <li>Direct crop selling without middlemen</li>
              <li>Soil & crop guidance</li>
              <li>Government scheme alerts</li>
              <li>Chatbot support for instant help</li>
              <li>Community to share knowledge</li>
            </ul>
          </div>
        </div>

        {/* For Consumers */}
        <div className="info-card">
          <div className="info-card-header">
            <span className="card-icon">🛒</span>
            <h3>For Consumers</h3>
          </div>
          <div className="info-card-content">
            <ul>
              <li>Buy fresh produce directly from farmers</li>
              <li>Fair pricing</li>
              <li>Transparency & trust</li>
              <li>Support local farming communities</li>
            </ul>
          </div>
        </div>

        {/* Technology */}
        <section className="technology-strip">
          <h3>🤖 Smart Technology for Smart Farming</h3>
          <p>Bhoomi uses modern technology like:</p>
          <div className="tech-icons">
            <div className="tech-item">
              <span className="tech-icon">🤖</span>
              <span>AI-powered chatbot</span>
            </div>
            <div className="tech-item">
              <span className="tech-icon">📊</span>
              <span>Data-driven insights</span>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🌤️</span>
              <span>Weather alerts</span>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🌐</span>
              <span>Multilingual support</span>
            </div>
          </div>
        </section>

        {/* Vision */}
        <section className="vision-section">
          <h3>🌾 Our Vision</h3>
          <p>
            To create a future where every farmer is digitally empowered,
            informed, and financially strong—while consumers get access to
            healthy, affordable, and transparent produce.
          </p>
          <p>
            ❤️ Why Bhoomi? Because Bhoomi means land—and land deserves respect,
            care, and innovation.
          </p>
        </section>
      </main>
    </div>
  );
};

export default AboutUs;
