import React from "react";
import "./FarmerDashboard.css";

const SellSection: React.FC = () => {
  return (
    <div className="section-placeholder">
      <h2>💰 Sell Section</h2>
      <p>List your crops and products for sale to consumers and businesses.</p>
      <div
        className="main-card"
        style={{ marginTop: "2rem", textAlign: "left" }}
      >
        <div className="card-header">
          <span className="card-title">Your Active Listings</span>
          <button className="btn-action">+ Add New Listing</button>
        </div>
        <p>• Wheat - 500 kg - ₹2100/qt</p>
        <p>• Rice - 300 kg - ₹1900/qt</p>
        <p>• Tomatoes - 200 kg - ₹40/kg</p>
      </div>
      <div
        className="main-card"
        style={{ marginTop: "1.5rem", textAlign: "left" }}
      >
        <div className="card-header">
          <span className="card-title">Sales Analytics</span>
        </div>
        <p>Total Revenue: ₹45,000</p>
        <p>Items Sold: 24</p>
        <p>Average Rating: 4.5 ⭐</p>
      </div>
    </div>
  );
};

export default SellSection;
