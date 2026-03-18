import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import "../styles/AuthForm.css";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const { notify } = useNotifications();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    const result = await signUp({ username, email, password, role });
    if (!result.ok) {
      setError(result.message);
      setValidated(true);
      return;
    }

    notify({
      title: "Account created",
      message: "Your account has been created. Please sign in to continue."
    });
    navigate("/signin");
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
        <h2>Sign Up</h2>
        <p className="auth-form-subtitle">Create your account to start your eco journey.</p>

        {error && <div className="alert alert-danger">{error}</div>}

        <form noValidate onSubmit={handleSubmit} className={`auth-form needs-validation ${validated ? "was-validated" : ""}`}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            minLength="3"
            required
          />
          <div className="invalid-feedback d-block">
            {validated && username.length < 3 ? "Username must be at least 3 characters." : ""}
          </div>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="invalid-feedback d-block">{!email && validated ? "Enter a valid email." : ""}</div>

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

          <select
            className="form-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="user">User</option>
            <option value="collector">Collector</option>
          </select>

          <button type="submit" className="auth-submit-btn">Sign Up</button>
        </form>
        <p className="auth-helper-text">Already have an account? <Link to="/signin">Sign in</Link></p>
      </div>
    </div>
  );
}

export default Signup;
