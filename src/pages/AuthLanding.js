import { Link } from "react-router-dom";
import "../styles/AuthLanding.css";

function AuthLanding() {
  return (
    <div
      className="auth-landing"
      style={{
        backgroundImage:
          "linear-gradient(rgba(14, 37, 24, 0.35), rgba(14, 37, 24, 0.35)), url('/images/img2bg.jpg')",
      }}
    >
      <div className="auth-box">
        <h1>Welcome to EcoFlow</h1>
        <p>Continue with your account to access recycling, rewards, and pickup services.</p>
        <div className="auth-actions">
          <Link to="/signin" className="auth-btn primary">Sign In</Link>
          <Link to="/signup" className="auth-btn secondary">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}

export default AuthLanding;
