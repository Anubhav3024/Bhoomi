import React from "react";

const ConsumerHome: React.FC = () => {
  return (
    <div className="section-container">
      <div className="welcome-section">
        <h1>Welcome to Bhoomi Market! 🌾</h1>
        <p>Fresh produce directly from local farmers</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-info">
            <h3>Cart Items</h3>
            <p className="stat-value">0</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>Orders</h3>
            <p className="stat-value">0</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>Products Listed</h3>
            <p className="stat-value">0</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-info">
            <h3>Favorites</h3>
            <p className="stat-value">0</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button className="action-btn">
            <span className="action-icon">🛒</span>
            <span>Browse Products</span>
          </button>
          <button className="action-btn">
            <span className="action-icon">💰</span>
            <span>Sell Products</span>
          </button>
          <button className="action-btn">
            <span className="action-icon">📜</span>
            <span>View History</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsumerHome;
