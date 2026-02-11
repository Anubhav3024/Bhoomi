import React, { useState, useEffect } from "react";
import "./ConsumerDashboard.css";
import logo from "../../assets/logo.png";

// Import shared components
import AddProductButton from "../shared/AddProductButton";
import AddProductModal from "../shared/AddProductModal";

// Import section components (will create these)
import ConsumerHome from "./ConsumerHome";
import ConsumerBuySection from "./ConsumerBuySection";
import ConsumerSellSection from "./ConsumerSellSection";
import ConsumerHistory from "./ConsumerHistory";
import ConsumerSettings from "./ConsumerSettings";

// Import Supabase client
import { supabase } from "../../lib/supabaseClient";

interface ConsumerDashboardProps {
  onLogout: () => void;
  userId: string;
  userRole: "consumer";
}

type NavSection = "dashboard" | "buy" | "sell" | "history" | "settings";

interface UserProfile {
  name: string | null;
  email: string | null;
  location: string | null;
}

const ConsumerDashboard: React.FC<ConsumerDashboardProps> = ({
  onLogout,
  userId,
  userRole,
}) => {
  const [activeSection, setActiveSection] = useState<NavSection>("dashboard");
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: null,
    email: null,
    location: null,
  });

  // Fetch user profile data
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("name, email, location")
          .eq("id", userId)
          .single();

        if (error) {
          console.error("Error fetching profile:", error);
          return;
        }

        if (data) {
          setUserProfile({
            name: data.name,
            email: data.email,
            location: data.location,
          });
        }
      } catch (err) {
        console.error("Error:", err);
      }
    };

    if (userId) {
      fetchUserProfile();
    }
  }, [userId]);

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <ConsumerHome />;
      case "buy":
        return (
          <ConsumerBuySection
            userRole={userRole}
            userId={userId}
            refreshTrigger={refreshTrigger}
          />
        );
      case "sell":
        return <ConsumerSellSection userId={userId} />;
      case "history":
        return <ConsumerHistory userId={userId} />;
      case "settings":
        return <ConsumerSettings userId={userId} />;
      default:
        return <ConsumerHome />;
    }
  };

  return (
    <div className="Consumer-dashboard">
      {/* Fixed Header */}
      <header className="dashboard-header">
        <div className="header-center">
          <img src={logo} alt="Bhoomi Logo" className="header-logo" />
          <h1 className="header-title">Bhoomi Market</h1>
        </div>
        <div className="header-right">
          <img src={logo} alt="Bhoomi" className="header-logo-small" />
          <button onClick={onLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-body">
        {/* Fixed Vertical Sidebar */}
        <aside className="sidebar">
          {/* User Profile Section */}
          <div className="sidebar-profile">
            <div className="profile-avatar">
              <span className="avatar-letter">
                {userProfile.name
                  ? userProfile.name.charAt(0).toUpperCase()
                  : "C"}
              </span>
            </div>
            <div className="profile-info">
              <h3 className="profile-name">{userProfile.name || "Consumer"}</h3>
              <p className="profile-email">
                {userProfile.email || "consumer@email.com"}
              </p>
              <p className="profile-location">
                📍 {userProfile.location || "Location"}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeSection === "dashboard" ? "active" : ""}`}
              onClick={() => setActiveSection("dashboard")}
            >
              <span className="nav-icon">🏠</span>
              <span className="nav-text">Dashboard</span>
            </button>
            <button
              className={`nav-item ${activeSection === "buy" ? "active" : ""}`}
              onClick={() => setActiveSection("buy")}
            >
              <span className="nav-icon">🛒</span>
              <span className="nav-text">Buy</span>
            </button>
            <button
              className={`nav-item ${activeSection === "sell" ? "active" : ""}`}
              onClick={() => setActiveSection("sell")}
            >
              <span className="nav-icon">💰</span>
              <span className="nav-text">Sell</span>
            </button>
            <button
              className={`nav-item ${activeSection === "history" ? "active" : ""}`}
              onClick={() => setActiveSection("history")}
            >
              <span className="nav-icon">📜</span>
              <span className="nav-text">History</span>
            </button>
            <button
              className={`nav-item ${activeSection === "settings" ? "active" : ""}`}
              onClick={() => setActiveSection("settings")}
            >
              <span className="nav-icon">⚙️</span>
              <span className="nav-text">Settings</span>
            </button>
          </nav>
        </aside>

        {/* Main Content Area - Changeable */}
        <main className="main-content">{renderContent()}</main>
      </div>

      {/* Add Product Button */}
      <AddProductButton onClick={() => setIsAddProductModalOpen(true)} />

      {/* Add Product Modal */}
      <AddProductModal
        isOpen={isAddProductModalOpen}
        onClose={() => setIsAddProductModalOpen(false)}
        userId={userId}
        userRole={userRole}
        onProductAdded={() => {
          setRefreshTrigger((prev) => prev + 1);
          setIsAddProductModalOpen(false);
        }}
      />
    </div>
  );
};

export default ConsumerDashboard;
