import React, { useState, useEffect } from "react";
import "./FarmerDashboard.css";
import logo from "../../assets/logo.png";

// Import section components
import DashboardHome from "./DashboardHome";
import PurchaseSection from "./PurchaseSection";
import SellSection from "./SellSection";
import MarketplaceSection from "./MarketplaceSection";
import CommunitySection from "./CommunitySection";
import ChatWithUsSection from "./ChatWithUsSection";
import GovernmentSchemesSection from "./GovernmentSchemesSection";
import SettingsSection from "./SettingsSection";

// Import Supabase client
import { supabase } from "../../lib/supabaseClient";

// Import shared components
import AddProductButton from "../shared/AddProductButton";
import AddProductModal from "../shared/AddProductModal";

interface FarmerDashboardProps {
  onLogout: () => void;
  userId: string;
  userRole: "farmer";
}

type NavSection =
  | "dashboard"
  | "buy"
  | "sell"
  | "marketplace"
  | "community"
  | "chat"
  | "schemes"
  | "settings";

interface UserProfile {
  name: string | null;
  email: string | null;
  location: string | null;
}

const FarmerDashboard: React.FC<FarmerDashboardProps> = ({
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
        return <DashboardHome />;
      case "buy":
        return (
          <PurchaseSection
            userRole={userRole}
            userId={userId}
            refreshTrigger={refreshTrigger}
          />
        );
      case "sell":
        return <SellSection />;
      case "marketplace":
        return <MarketplaceSection />;
      case "community":
        return <CommunitySection />;
      case "chat":
        return <ChatWithUsSection />;
      case "schemes":
        return <GovernmentSchemesSection />;
      case "settings":
        return <SettingsSection />;
      default:
        return null;
    }
  };

  return (
    <div className="farmer-dashboard">
      {/* Header - Fixed */}
      <header className="dashboard-header">
        <div className="header-center">
          <img src={logo} alt="Bhoomi" className="header-logo" />
          <span className="dashboard-title">Bhoomi Farmer</span>
        </div>
        <div className="header-right">
          <img src={logo} alt="Bhoomi" className="header-logo-small" />
          <button onClick={onLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-body">
        {/* Sidebar Navigation - Fixed */}
        <aside className="sidebar">
          <div className="user-profile-card">
            <div className="profile-avatar">
              <img src={logo} alt="User" />
            </div>
            <h3 className="profile-name">{userProfile.name || "Farmer"}</h3>
            <p className="profile-email">
              {userProfile.email || "farmer@email.com"}
            </p>
            <p className="profile-location">
              📍 {userProfile.location || "Location"}
            </p>
          </div>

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
              className={`nav-item ${activeSection === "marketplace" ? "active" : ""}`}
              onClick={() => setActiveSection("marketplace")}
            >
              <span className="nav-icon">🏪</span>
              <span className="nav-text">Marketplace</span>
            </button>
            <button
              className={`nav-item ${activeSection === "community" ? "active" : ""}`}
              onClick={() => setActiveSection("community")}
            >
              <span className="nav-icon">👥</span>
              <span className="nav-text">Community</span>
            </button>
            <button
              className={`nav-item ${activeSection === "chat" ? "active" : ""}`}
              onClick={() => setActiveSection("chat")}
            >
              <span className="nav-icon">💬</span>
              <span className="nav-text">Chat with Us</span>
            </button>
            <button
              className={`nav-item ${activeSection === "schemes" ? "active" : ""}`}
              onClick={() => setActiveSection("schemes")}
            >
              <span className="nav-icon">🏛️</span>
              <span className="nav-text">Govt. Schemes</span>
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

export default FarmerDashboard;
