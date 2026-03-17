import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import API_BASE_URL from "../config/api";
import { useAuth } from "../context/AuthContext";

function UserPickupActivityPage() {
  const { currentUser } = useAuth();
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/pickupRequests`);
        setRequests(res.data.filter((item) => item.userId === currentUser?.id));
      } catch {
        setRequests([]);
      }
    };

    loadRequests();
  }, [currentUser]);

  const pendingCount = requests.filter((item) => item.status === "Pending").length;
  const acceptedCount = requests.filter((item) => item.status === "Accepted").length;
  const collectedCount = requests.filter((item) => item.status === "Collected").length;
  const totalWeight = requests.reduce((sum, item) => sum + Number(item.weight || 0), 0);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-xl-11">
          <div className="card border-0 shadow-lg mb-4">
            <div className="card-body p-4 p-lg-5">
              <div className="row g-4 align-items-center">
                <div className="col-12 col-lg-8">
                  <span className="badge text-bg-primary-subtle text-primary mb-2">User Activity</span>
                  <h1 className="display-6 fw-bold mb-2">All Pickup Activity</h1>
                  <p className="text-secondary mb-0">
                    Complete history of your pickup requests, locations, weights, and collection progress.
                  </p>
                </div>
                <div className="col-12 col-lg-4">
                  <div className="d-grid gap-2 d-sm-flex justify-content-lg-end">
                    <Link to="/profile" className="btn btn-outline-secondary">
                      Back to Profile
                    </Link>
                    <Link to="/pickup" className="btn btn-primary">
                      New Pickup
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-12 col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="text-primary fw-semibold text-uppercase small mb-2">Total Requests</div>
                  <div className="display-6 fw-bold">{requests.length}</div>
                  <p className="text-secondary mb-0">Every pickup request created by your account.</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="text-warning fw-semibold text-uppercase small mb-2">Pending</div>
                  <div className="display-6 fw-bold">{pendingCount}</div>
                  <p className="text-secondary mb-0">Requests still waiting for action.</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="text-success fw-semibold text-uppercase small mb-2">Collected</div>
                  <div className="display-6 fw-bold">{collectedCount}</div>
                  <p className="text-secondary mb-0">Requests already completed successfully.</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="text-info fw-semibold text-uppercase small mb-2">Total Weight</div>
                  <div className="display-6 fw-bold">{totalWeight} kg</div>
                  <p className="text-secondary mb-0">Combined recyclable quantity from all requests.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-lg">
            <div className="card-body p-4 p-lg-5">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                <div>
                  <span className="badge text-bg-light border text-primary mb-2">Pickup Listing</span>
                  <h2 className="mb-1">Request History</h2>
                  <p className="text-secondary mb-0">
                    Review each request with its location, waste type, quantity, and current status.
                  </p>
                </div>
                <div className="d-flex gap-2 flex-wrap">
                  <span className="badge text-bg-warning">{pendingCount} Pending</span>
                  <span className="badge text-bg-primary">{acceptedCount} Accepted</span>
                  <span className="badge text-bg-success">{collectedCount} Collected</span>
                </div>
              </div>

              {requests.length === 0 ? (
                <div className="alert alert-light border mb-0">No pickup activity available yet.</div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Location</th>
                        <th>Waste Type</th>
                        <th>Weight</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {requests.slice().reverse().map((item) => (
                        <tr key={item.id}>
                          <td className="fw-semibold">{item.date}</td>
                          <td>{item.time || "-"}</td>
                          <td>
                            <div className="fw-semibold">{item.address || "-"}</div>
                            <div className="text-secondary small">{[item.zone, item.city].filter(Boolean).join(", ")}</div>
                          </td>
                          <td>{item.wasteType}</td>
                          <td>{item.weight} kg</td>
                          <td>
                            <span className={`badge ${item.status === "Pending" ? "text-bg-warning" : item.status === "Accepted" ? "text-bg-primary" : "text-bg-success"}`}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserPickupActivityPage;
