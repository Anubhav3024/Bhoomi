import React, { useState } from "react";
import "./Register.css";
import logo from "../assets/logo.png";
import { supabase } from "../lib/supabaseClient";

interface RegisterProps {
  onBackToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onBackToLogin }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    gender: "",
    location: "",
    pincode: "",
    role: "farmer", // Default role, user will likely select this via flow but for now let's assume we capture it or default it.
    // Wait, the previous flow had role selection on landing page.
    // We should probably pass the selected role here or allow selection if not passed.
    // For now, I'll add a Role Selector to be safe or just assume it's part of the flow.
    // The user request said "handle all separately for farmer it has different and for customer it has different database".
    // I will add a Role dropdown to be explicit if it wasn't passed, or preferably, I should accept 'role' as a prop.
    // Let's modify the props to accept 'role' or add a selector.
    // Given the previous step 'LandingPage' passed role to 'App', 'App' should likely pass it to 'Register' or 'Register' should allow selecting it.
    // In App.tsx current view 'register' doesn't receive 'role'.
    // I will add a Role selector in the form for clarity and robustness.
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { name, email, password, contact, gender, location, pincode, role } =
      formData;

    try {
      // 1. Sign up with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            role: role,
          },
          emailRedirectTo: window.location.origin,
        },
      });

      if (authError) throw authError;

      if (authData.user) {
        // 2. Insert into profiles table
        const { error: dbError } = await supabase.from("profiles").insert([
          {
            id: authData.user.id, // Link to auth user
            name,
            email,
            phone: contact,
            gender,
            location,
            pincode,
            role, // Store role in profiles table
          },
        ] as any);

        if (dbError) {
          console.error("Profile creation error:", dbError);
          throw new Error("Failed to create user profile. Please try again.");
        }

        // Registration successful - App.tsx auth listener will handle redirect
        // Don't call onRegister(), let the auth state change redirect to dashboard
      }
    } catch (err: any) {
      console.error("Registration error:", err);
      setError(err.message || "An error occurred during registration.");
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <img src={logo} alt="Bhoomi Logo" className="auth-logo" />
          <h1>Create Account</h1>
          <p>Join the Bhoomi community today</p>
        </div>

        {error && (
          <div
            className="error-message"
            style={{ color: "red", textAlign: "center", marginBottom: "10px" }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="register-form">
          {/* Add Role Selection */}
          <div className="form-group full-width">
            <label htmlFor="role">I am a *</label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="farmer">Farmer</option>
              <option value="consumer">Consumer</option>
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">Password *</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact">Contact Number *</label>
              <input
                type="tel"
                id="contact"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="gender">Gender *</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="pincode">Pincode *</label>
              <input
                type="text"
                id="pincode"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="6-digit pincode"
                pattern="[0-9]{6}"
                required
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label htmlFor="location">Location / Village *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter your village or city name"
              required
            />
          </div>

          <button type="submit" className="btn-register" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="back-to-login">
          <p>
            Already have an account?{" "}
            <button onClick={onBackToLogin} className="link-button">
              Login here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
