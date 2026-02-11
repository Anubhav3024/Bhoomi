import { useState, useEffect } from "react";
import Loader from "./components/Loader";
import Login from "./components/Login";
import Register from "./components/Register";
import LandingPage from "./components/LandingPage";
import AboutUs from "./components/AboutUs";
import FarmerDashboard from "./components/farmer/FarmerDashboard";
import ConsumerDashboard from "./components/consumer/ConsumerDashboard";
import "./App.css";

import { supabase, isSupabaseConfigured } from "./supabaseClient";

// ... existing ViewType definition ...
type ViewType =
  | "home"
  | "loader"
  | "login"
  | "register"
  | "dashboard"
  | "about";

function App() {
  const [currentView, setCurrentView] = useState<ViewType>("home");
  const [userRole, setUserRole] = useState<"farmer" | "consumer" | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    // Get theme from localStorage or default to light
    const savedTheme = localStorage.getItem("bhoomi-theme");
    return (savedTheme as "light" | "dark") || "light";
  });

  // Check active session on mount
  useEffect(() => {
    // Only run authentication if Supabase is properly configured
    if (!isSupabaseConfigured) {
      console.log("Supabase not configured - skipping authentication");
      return;
    }

    const initSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session && session.user) {
        // Get role from profiles table
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .single();

        if (profile && profile.role) {
          setUserRole(profile.role as "farmer" | "consumer");
          setUserId(session.user.id);
          setCurrentView("dashboard");
        }
      }
    };

    initSession();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session && session.user) {
        // Get role from profiles table
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .single();

        if (profile && profile.role) {
          setUserRole(profile.role as "farmer" | "consumer");
          setUserId(session.user.id);
          setCurrentView("dashboard");
        }
      } else {
        // If signed out
        setUserRole(null);
        setUserId(null);
        // Only redirect if currently on dashboard
        if (currentView === "dashboard") setCurrentView("home");
      }
    });

    return () => subscription.unsubscribe();
  }, []); // Run once on mount

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("bhoomi-theme", theme);
  }, [theme]);

  // Handle when user clicks "I am a Farmer" or "I am a Consumer"
  const handleGetStarted = (role: "farmer" | "consumer") => {
    setUserRole(role);
    // Show loader
    setCurrentView("loader");

    // After 1.5 seconds, navigate to login
    setTimeout(() => {
      setCurrentView("login");
    }, 1500);
  };

  const handleCreateAccount = () => {
    setCurrentView("register");
  };

  const handleBackToLogin = () => {
    setCurrentView("login");
  };

  const handleBackFromAbout = () => {
    setCurrentView("home");
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setUserRole(null);
    setUserId(null);
    setCurrentView("home");
  };

  return (
    <div className="app">
      {currentView === "home" && (
        <LandingPage
          onGetStarted={handleGetStarted}
          onAboutUs={() => setCurrentView("about")}
          theme={theme}
          setTheme={setTheme}
        />
      )}
      {currentView === "loader" && (
        <div className="loader-wrapper">
          <Loader />
          <p className="loading-text"></p>
        </div>
      )}
      {currentView === "login" && (
        <Login onCreateAccount={handleCreateAccount} selectedRole={userRole} />
      )}
      {currentView === "register" && (
        <Register onBackToLogin={handleBackToLogin} />
      )}
      {currentView === "dashboard" && userRole === "farmer" && userId && (
        <FarmerDashboard
          onLogout={handleLogout}
          userId={userId}
          userRole="farmer"
        />
      )}
      {currentView === "dashboard" && userRole === "consumer" && userId && (
        <ConsumerDashboard
          onLogout={handleLogout}
          userId={userId}
          userRole="consumer"
        />
      )}
      {/* Fallback if no role selected (shouldn't happen in flow but good for safety) */}
      {currentView === "dashboard" && !userRole && (
        <LandingPage
          onGetStarted={handleGetStarted}
          onAboutUs={() => setCurrentView("about")}
          theme={theme}
          setTheme={setTheme}
        />
      )}
      {currentView === "about" && (
        <AboutUs
          onBack={handleBackFromAbout}
          theme={theme}
          setTheme={setTheme}
        />
      )}
    </div>
  );
}

export default App;
