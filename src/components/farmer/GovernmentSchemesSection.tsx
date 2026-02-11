import React from "react";
import "./FarmerDashboard.css";

const GovernmentSchemesSection: React.FC = () => {
  return (
    <div className="section-placeholder">
      <h2>🏛️ Government Schemes</h2>
      <div className="schemes-list">
        <div className="scheme-item">
          <h3>PM Kisan Samman Nidhi</h3>
          <p>Financial benefit of ₹6000 per year to farmer families.</p>
          <button className="btn-action" style={{ marginTop: "0.5rem" }}>
            Apply Now
          </button>
        </div>
        <div className="scheme-item">
          <h3>Soil Health Card Scheme</h3>
          <p>
            Get your soil tested and receive recommendations for optimal crop
            yield.
          </p>
          <button className="btn-action" style={{ marginTop: "0.5rem" }}>
            Apply Now
          </button>
        </div>
        <div className="scheme-item">
          <h3>Pradhan Mantri Fasal Bima Yojana</h3>
          <p>
            Crop insurance scheme providing financial support in case of crop
            failure.
          </p>
          <button className="btn-action" style={{ marginTop: "0.5rem" }}>
            Apply Now
          </button>
        </div>
        <div className="scheme-item">
          <h3>Kisan Credit Card (KCC)</h3>
          <p>
            Credit facility for farmers to meet their agricultural needs at
            subsidized interest rates.
          </p>
          <button className="btn-action" style={{ marginTop: "0.5rem" }}>
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default GovernmentSchemesSection;
