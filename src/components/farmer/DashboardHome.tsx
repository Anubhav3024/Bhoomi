import React from "react";
import "./FarmerDashboard.css";

const DashboardHome: React.FC = () => {
  return (
    <>
      <section className="welcome-section">
        <h2>Welcome back, Farmer!</h2>
        <p>Here's what's happening on your farm today.</p>
      </section>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Active Listings</h3>
          <div className="stat-value">12</div>
        </div>
        <div className="stat-card">
          <h3>Total Sales</h3>
          <div className="stat-value">₹ 45,000</div>
        </div>
        <div className="stat-card">
          <h3>Weather</h3>
          <div className="stat-value">28°C 🌤️</div>
        </div>
        <div className="stat-card">
          <h3>New Orders</h3>
          <div className="stat-value">5</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="main-col">
          <div className="main-card">
            <div className="card-header">
              <span className="card-title">My Crops</span>
              <button className="btn-action">+ Add Crop</button>
            </div>
            <p>You have listed Wheat, Rice, and Tomatoes.</p>
          </div>

          <div className="main-card">
            <div className="card-header">
              <span className="card-title">Recent Orders</span>
            </div>
            <p>Order #1234 - Tomatoes - Pending</p>
            <p>Order #1235 - Wheat - Delivered</p>
          </div>
        </div>

        <div className="side-col">
          <div className="main-card">
            <div className="card-header">
              <span className="card-title">Govt Schemes</span>
            </div>
            <ul>
              <li>PM Kisan Samman Nidhi</li>
              <li>Soil Health Card Scheme</li>
            </ul>
          </div>
          <div className="main-card">
            <div className="card-header">
              <span className="card-title">Market Rates</span>
            </div>
            <ul>
              <li>Wheat: ₹2100/qt</li>
              <li>Rice: ₹1900/qt</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardHome;
