import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";

function CollectorDashboard() {
  const [requests, setRequests] = useState([]);
  const API = `${API_BASE_URL}/pickupRequests`;

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const res = await axios.get(API);
        setRequests(res.data);
      } catch {
        setRequests([]);
      }
    };

    loadRequests();
  }, [API]);

  const acceptedRequests = requests.filter((req) => req.status === "Accepted");
  const collectedRequests = requests.filter((req) => req.status === "Collected");
  const today = new Date().toISOString().split("T")[0];
  const todayCollections = collectedRequests.filter((req) => req.date === today).length;
  const collectionWeight = acceptedRequests.reduce((sum, req) => sum + Number(req.weight || 0), 0);

  return (
    <div
      className="py-5"
      style={{ minHeight: "100vh", background: "linear-gradient(180deg, #f3f8ff 0%, #eef6f2 100%)" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-11">
            <div className="card border-0 shadow-lg mb-4">
              <div className="card-body p-4 p-lg-5">
                <div className="row g-4 align-items-center">
                  <div className="col-12 col-lg-7">
                    <span className="badge text-bg-primary-subtle text-primary mb-2">
                      Collector Dashboard
                    </span>
                    <h1 className="display-5 fw-bold mb-2">Collection Overview</h1>
                    <p className="text-secondary mb-0">
                      Focus on approved pickups, route-ready work, and completed collection outcomes.
                    </p>
                  </div>
                  <div className="col-12 col-lg-5">
                    <div className="card border-primary-subtle bg-primary bg-opacity-10">
                      <div className="card-body">
                        <div className="small text-primary text-uppercase fw-semibold mb-2">Collector Snapshot</div>
                        <div className="row g-3 text-center">
                          <div className="col-6">
                            <div className="fw-semibold text-secondary small">Ready Pickups</div>
                            <div className="fs-4 fw-bold">{acceptedRequests.length}</div>
                          </div>
                          <div className="col-6">
                            <div className="fw-semibold text-secondary small">Ready Weight</div>
                            <div className="fs-4 fw-bold">{collectionWeight} kg</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-12 col-md-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div className="text-primary fw-semibold text-uppercase small mb-2">Assigned</div>
                    <div className="display-6 fw-bold">{acceptedRequests.length}</div>
                    <p className="text-secondary mb-0">Accepted pickups waiting to be collected.</p>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div className="text-success fw-semibold text-uppercase small mb-2">Completed</div>
                    <div className="display-6 fw-bold">{collectedRequests.length}</div>
                    <p className="text-secondary mb-0">Requests marked as collected.</p>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div className="text-info fw-semibold text-uppercase small mb-2">Today</div>
                    <div className="display-6 fw-bold">{todayCollections}</div>
                    <p className="text-secondary mb-0">Collections scheduled for {today}.</p>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div className="text-warning fw-semibold text-uppercase small mb-2">Pending Admin</div>
                    <div className="display-6 fw-bold">{requests.filter((req) => req.status === "Pending").length}</div>
                    <p className="text-secondary mb-0">Requests not yet released for collection.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CollectorDashboard;
