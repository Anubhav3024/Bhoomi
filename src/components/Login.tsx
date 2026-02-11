import React, { useState } from "react";
import "./Login.css";
import logo from "../assets/logo.png";
import { supabase } from "../lib/supabaseClient";

interface LoginProps {
  onCreateAccount: () => void;
  selectedRole: "farmer" | "consumer" | null; // Role selected from landing page
}

const Login: React.FC<LoginProps> = ({ onCreateAccount, selectedRole }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (email && password) {
      try {
        const { data, error: authError } =
          await supabase.auth.signInWithPassword({
            email,
            password,
          });

        if (authError) {
          throw authError;
        }

        if (data.user) {
          // Check if user exists in profiles table
          const { data: profileData, error: profileError } = (await supabase
            .from("profiles")
            .select("role")
            .eq("id", data.user.id)
            .single()) as { data: { role: string } | null; error: any };

          if (profileError || !profileData) {
            await supabase.auth.signOut();
            setError("Profile not found. Please contact support.");
            setLoading(false);
            return;
          }

          // Verify role matches if selectedRole was provided
          if (selectedRole && profileData.role !== selectedRole) {
            await supabase.auth.signOut();
            const expectedRole =
              selectedRole === "farmer" ? "Farmer" : "Consumer";
            const actualRole =
              profileData.role === "farmer" ? "Consumer" : "Farmer";
            setError(
              `This account is registered as a ${actualRole}. Please use the "I am a ${actualRole}" option.`,
            );
            setLoading(false);
            return;
          }

          // Login successful - App.tsx auth listener will handle the redirect
          // Don't call onLogin() here, let the auth state change handle it
        }
      } catch (err: any) {
        console.error("Login Error:", err);
        setError(err.message || "Invalid email or password.");
        setLoading(false);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <img src={logo} alt="Bhoomi Logo" className="auth-logo" />
          <h1>Welcome to Bhoomi</h1>
          <p>Empowering Farmers, Growing Solutions</p>
        </div>

        {error && (
          <div
            className="error-message"
            style={{ color: "red", textAlign: "center", marginBottom: "10px" }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <button onClick={onCreateAccount} className="btn-create-account">
          Create New Account
        </button>

        <p className="forgot-password">
          <a href="#">Forgot Password?</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
