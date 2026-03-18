import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Footer.css";

function Footer() {
  const { currentUser } = useAuth();

  const commonLinks = [
    { to: "/home", label: "Home" },
    { to: "/profile", label: "Profile" },
    { to: "/recycling", label: "Recycling Guide" },
  ];

  const roleLinks =
    currentUser?.role === "admin"
      ? [
          { to: "/admin/dashboard", label: "Admin Dashboard" },
          { to: "/admin/requests", label: "Admin Requests" },
        ]
      : currentUser?.role === "collector"
        ? [
            { to: "/collector/dashboard", label: "Collector Dashboard" },
            { to: "/collector/requests", label: "Collector Requests" },
          ]
        : [
            { to: "/pickup", label: "Schedule Pickup" },
            { to: "/waste", label: "Waste Rewards" },
            { to: "/rewards", label: "Redeem Rewards" },
          ];

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <h3>EcoRecycler</h3>
          <p>Smart waste management for cleaner communities.</p>
        </div>

        <div className="footer-links">
          {commonLinks.map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
          {roleLinks.map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
        </div>
      </div>
      <p className="footer-note">2026 Jayasri_Developer. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
