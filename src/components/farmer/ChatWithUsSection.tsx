import React from "react";
import "./FarmerDashboard.css";

const ChatWithUsSection: React.FC = () => {
  return (
    <div className="section-placeholder">
      <h2>💬 Chat with Us</h2>
      <p>Get support and assistance from our team.</p>
      <div
        className="main-card"
        style={{ marginTop: "2rem", textAlign: "left" }}
      >
        <div className="card-header">
          <span className="card-title">Support Chat</span>
        </div>
        <p>📞 Customer Support: Available 24/7</p>
        <p>📧 Email: support@bhoomi.com</p>
        <p>💬 Live Chat: Start a conversation</p>
        <button className="btn-action" style={{ marginTop: "1rem" }}>
          Start Chat
        </button>
      </div>
      <div
        className="main-card"
        style={{ marginTop: "1.5rem", textAlign: "left" }}
      >
        <div className="card-header">
          <span className="card-title">FAQs</span>
        </div>
        <p>❓ How do I list my products?</p>
        <p>❓ What are the payment methods?</p>
        <p>❓ How to track my orders?</p>
        <p>❓ How to apply for government schemes?</p>
      </div>
    </div>
  );
};

export default ChatWithUsSection;
