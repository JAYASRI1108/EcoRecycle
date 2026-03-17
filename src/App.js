import { BrowserRouter as Router, Navigate, Outlet, Route, Routes } from "react-router-dom";
import "./App.css";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRequestsPage from "./pages/AdminRequestsPage";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import RewardRedeem from "./Components/RewardRedeem";
import ProtectedRoute from "./Components/ProtectedRoute";
import ToastContainer from "./Components/ToastContainer";
import { AuthProvider } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import AuthLanding from "./pages/AuthLanding";
import CleanAreaChallenge from "./pages/CleanAreaChallenge";
import CollectorDashboard from "./pages/CollectorDashboard";
import CollectorRequestsPage from "./pages/CollectorRequestsPage";
import EWasteGuide from "./pages/EWasteGuide";
import GlassGuide from "./pages/GlassGuide";
import Home from "./pages/Home";
import MedicalWaste from "./pages/MedicalWaste";
import NuclearWasteGuide from "./pages/NuclearWaste";
import OrganicGuide from "./pages/OrganicGuide";
import PaperGuide from "./pages/PaperGuide";
import PickupRequest from "./pages/PickupRequest";
import PlasticGuide from "./pages/PlasticGuide";
import Profile from "./pages/Profile";
import RecyclingGuide from "./pages/RecyclingGuide";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import UserPickupActivityPage from "./pages/UserPickupActivityPage";
import UserRewardHistoryPage from "./pages/UserRewardHistoryPage";
import WasteReward from "./pages/WasteReward";

function AppLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function PublicLayout() {
  return (
    <>
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <ToastContainer />
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<AuthLanding />} />
              <Route path="/signin" element={<Signin />} />
              <Route path="/signup" element={<Signup />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route path="/home" element={<Home />} />
                <Route path="/waste" element={<WasteReward />} />
                <Route path="/recycling" element={<RecyclingGuide />} />
                <Route path="/plastic" element={<PlasticGuide />} />
                <Route path="/paper" element={<PaperGuide />} />
                <Route path="/glass" element={<GlassGuide />} />
                <Route path="/nuclear" element={<NuclearWasteGuide />} />
                <Route path="/organic" element={<OrganicGuide />} />
                <Route path="/ewaste" element={<EWasteGuide />} />
                <Route path="/medical" element={<MedicalWaste />} />
                <Route path="/profile" element={<Profile />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route element={<AppLayout />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/requests" element={<AdminRequestsPage />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["collector"]} />}>
              <Route element={<AppLayout />}>
                <Route path="/collector/dashboard" element={<CollectorDashboard />} />
                <Route path="/collector/requests" element={<CollectorRequestsPage />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
              <Route element={<AppLayout />}>
                <Route path="/pickup" element={<PickupRequest />} />
                <Route path="/challenge" element={<CleanAreaChallenge />} />
                <Route path="/rewards" element={<RewardRedeem />} />
                <Route path="/profile/pickup-activity" element={<UserPickupActivityPage />} />
                <Route path="/profile/reward-history" element={<UserRewardHistoryPage />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
