import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import "../styles/AuthForm.css";

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const { notify } = useNotifications();

  const handleLogin = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    const result = await signIn({ email, password });
    if (!result.ok) {
      setError(result.message);
      setValidated(true);
      return;
    }

    notify({
      title: "Login successful",
      message: `Welcome back, ${result.user.name || result.user.username}.`
    });
    const destination = location.state?.from?.pathname || "/home";
    navigate(destination);
  };

  return (
    <div
      className="auth-form-page"
      style={{
        backgroundImage:
          "linear-gradient(rgba(14, 37, 24, 0.35), rgba(14, 37, 24, 0.35)), url('/images/img2bg.jpg')"
      }}
    >
      <div className="auth-form-card">
        <h2>Sign In</h2>
        <p className="auth-form-subtitle">Access your account to continue.</p>

        {error && <div className="alert alert-danger">{error}</div>}

        <form noValidate onSubmit={handleLogin} className={`auth-form needs-validation ${validated ? "was-validated" : ""}`}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="invalid-feedback d-block">{!email && validated ? "Enter your email." : ""}</div>

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength="6"
            required
          />
          <div className="invalid-feedback d-block">
            {validated && password.length < 6 ? "Password must be at least 6 characters." : ""}
          </div>

          <button type="submit" className="auth-submit-btn">Login</button>
        </form>
        <p className="auth-helper-text">New user? <Link to="/signup">Create an account</Link></p>
      </div>
    </div>
  );
}

export default Signin;
