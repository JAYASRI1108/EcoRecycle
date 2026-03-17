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
        <div className="alert alert-light text-start small mt-3 mb-3">
          <div className="fw-semibold mb-1">Demo accounts</div>
          <div>`admin@ecoflow.com` / `admin123`</div>
          <div>`collector@ecoflow.com` / `collector123`</div>
          <div>`user@ecoflow.com` / `user123`</div>
        </div>
        <div className="auth-actions">
          <Link to="/signin" className="auth-btn primary">Sign In</Link>
          <Link to="/signup" className="auth-btn secondary">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}

export default AuthLanding;
