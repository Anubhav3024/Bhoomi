import React from "react";
import "./FarmerDashboard.css";

const MarketplaceSection: React.FC = () => {
  return (
    <div className="section-placeholder">
      <h2>🏪 Marketplace</h2>
      <p>
        Explore the marketplace to buy and sell agricultural products, connect
        with buyers and sellers.
      </p>
      <div className="dashboard-grid" style={{ marginTop: "2rem" }}>
        <div className="main-col">
          <div className="main-card" style={{ textAlign: "left" }}>
            <div className="card-header">
              <span className="card-title">Featured Products</span>
            </div>
            <p>🌾 Premium Wheat Seeds - ₹500/kg</p>
            <p>🌾 Organic Rice - ₹1800/qt</p>
            <p>🍅 Fresh Tomatoes - ₹35/kg</p>
            <p>🥔 Potatoes - ₹25/kg</p>
            <button className="btn-action" style={{ marginTop: "1rem" }}>
              View All Products
            </button>
          </div>

          <div className="main-card" style={{ textAlign: "left" }}>
            <div className="card-header">
              <span className="card-title">Top Sellers</span>
            </div>
            <p>⭐ Ramesh Kumar - 4.8 rating (120 sales)</p>
            <p>⭐ Priya Sharma - 4.9 rating (98 sales)</p>
            <p>⭐ Suresh Patel - 4.7 rating (156 sales)</p>
          </div>
        </div>

        <div className="side-col">
          <div className="main-card" style={{ textAlign: "left" }}>
            <div className="card-header">
              <span className="card-title">Market Trends</span>
            </div>
            <p>📈 Wheat prices up 5%</p>
            <p>📉 Rice prices down 2%</p>
            <p>📊 High demand for organic products</p>
          </div>

          <div className="main-card" style={{ textAlign: "left" }}>
            <div className="card-header">
              <span className="card-title">Categories</span>
            </div>
            <ul>
              <li>Seeds & Saplings</li>
              <li>Grains & Cereals</li>
              <li>Vegetables</li>
              <li>Fruits</li>
              <li>Equipment & Tools</li>
              <li>Fertilizers & Pesticides</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketplaceSection;
