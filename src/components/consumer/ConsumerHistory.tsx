import React from "react";

interface ConsumerHistoryProps {
  userId: string;
}

const ConsumerHistory: React.FC<ConsumerHistoryProps> = ({ userId }) => {
  return (
    <div className="section-container">
      <div className="section-header">
        <h1>Order History</h1>
        <p>View your past orders and transactions</p>
      </div>

      <div className="empty-state">
        <p>📜 No order history yet</p>
        <p>Your purchase and sales history will appear here</p>
      </div>

      {/* Future: Display orders from database */}
    </div>
  );
};

export default ConsumerHistory;
