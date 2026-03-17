import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import "../styles/Navbar.css";

function Navbar() {
  const { currentUser, signOut } = useAuth();
  const { notify } = useNotifications();
  const navigate = useNavigate();

  const handleLogout = () => {
    signOut();
    notify({
      title: "Logged out",
      message: "Your session has been cleared.",
      variant: "secondary"
    });
    navigate("/signin");
  };

  const canManageRequests = currentUser && ["admin", "collector"].includes(currentUser.role);
  const canSchedulePickup = currentUser?.role === "user";
  const canUseUserFeatures = currentUser?.role === "user";
  const dashboardPath =
    currentUser?.role === "admin"
      ? "/admin/dashboard"
      : currentUser?.role === "collector"
        ? "/collector/dashboard"
        : null;
  const requestsPath =
    currentUser?.role === "admin"
      ? "/admin/requests"
      : currentUser?.role === "collector"
        ? "/collector/requests"
        : null;

  return (
    <nav className="navbar navbar-expand-lg navbar-light app-navbar sticky-top">
      <div className="container">
        <Link to="/home" className="navbar-brand d-flex align-items-center gap-2 fw-bold text-success">
          <img src="/images/logo.png" alt="EcoRecycler logo" className="brand-logo" />
          EcoRecycler
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-2">
            <li className="nav-item">
              <NavLink to="/home" className="nav-link">Home</NavLink>
            </li>
            {canSchedulePickup && (
              <li className="nav-item">
                <NavLink to="/pickup" className="nav-link">Schedule Waste</NavLink>
              </li>
            )}
            {canUseUserFeatures && (
              <li className="nav-item">
                <NavLink to="/rewards" className="nav-link">Redeem Rewards</NavLink>
              </li>
            )}
            <li className="nav-item">
              <NavLink to="/recycling" className="nav-link">Recycling Guide</NavLink>
            </li>
            {canUseUserFeatures && (
              <li className="nav-item">
                <NavLink to="/challenge" className="nav-link">Eco Challenge</NavLink>
              </li>
            )}
            {canUseUserFeatures && (
              <li className="nav-item">
                <NavLink to="/profile/pickup-activity" className="nav-link">Pickup Activity</NavLink>
              </li>
            )}
            {canUseUserFeatures && (
              <li className="nav-item">
                <NavLink to="/profile/reward-history" className="nav-link">Reward History</NavLink>
              </li>
            )}
            {canManageRequests && (
              <li className="nav-item">
                <NavLink to={dashboardPath} className="nav-link">Dashboard</NavLink>
              </li>
            )}
            {canManageRequests && requestsPath && (
              <li className="nav-item">
                <NavLink to={requestsPath} className="nav-link">Requests</NavLink>
              </li>
            )}
            <li className="nav-item">
              <NavLink to="/profile" className="nav-link">Profile</NavLink>
            </li>
          </ul>

          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-2">
            <span className="badge text-bg-success-subtle text-success text-uppercase px-3 py-2">
              {currentUser?.role || "guest"}
            </span>
            <button type="button" className="btn btn-success btn-sm px-3" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
