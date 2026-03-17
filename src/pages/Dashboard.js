import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
import ViewRequests from "./ViewRequests";

function Dashboard() {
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

  const pendingCount = requests.filter((req) => req.status === "Pending").length;
  const acceptedCount = requests.filter((req) => req.status === "Accepted").length;
  const collectedCount = requests.filter((req) => req.status === "Collected").length;
  const totalWeight = requests.reduce((sum, req) => sum + Number(req.weight || 0), 0);

  return (
    <div
      className="py-5"
      style={{ minHeight: "100vh", background: "linear-gradient(180deg, #f4faf5 0%, #eef7f1 100%)" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-11">
            <div className="card border-0 shadow-lg mb-4">
              <div className="card-body p-4 p-lg-5">
                <div className="row g-4 align-items-center">
                  <div className="col-12 col-lg-7">
                    <span className="badge text-bg-success-subtle text-success mb-2">
                      Admin Dashboard
                    </span>
                    <h1 className="display-5 fw-bold mb-2">Pickup Requests Dashboard</h1>
                    <p className="text-secondary mb-0">
                      Monitor request activity, review collection progress, and manage pickup operations from a single dashboard page.
                    </p>
                  </div>
                  <div className="col-12 col-lg-5">
                    <div className="card border-success-subtle bg-success bg-opacity-10">
                      <div className="card-body">
                        <div className="small text-success text-uppercase fw-semibold mb-2">Live Overview</div>
                        <div className="row g-3 text-center">
                          <div className="col-6">
                            <div className="fw-semibold text-secondary small">Total Requests</div>
                            <div className="fs-4 fw-bold">{requests.length}</div>
                          </div>
                          <div className="col-6">
                            <div className="fw-semibold text-secondary small">Total Weight</div>
                            <div className="fs-4 fw-bold">{totalWeight} kg</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-4 mb-4">
              <div className="col-12 col-md-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div className="text-warning fw-semibold text-uppercase small mb-2">Pending</div>
                    <div className="display-6 fw-bold">{pendingCount}</div>
                    <p className="text-secondary mb-0">Requests waiting for review.</p>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div className="text-primary fw-semibold text-uppercase small mb-2">Accepted</div>
                    <div className="display-6 fw-bold">{acceptedCount}</div>
                    <p className="text-secondary mb-0">Approved and ready for collection.</p>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div className="text-success fw-semibold text-uppercase small mb-2">Collected</div>
                    <div className="display-6 fw-bold">{collectedCount}</div>
                    <p className="text-secondary mb-0">Completed pickup requests.</p>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div className="text-info fw-semibold text-uppercase small mb-2">Operations</div>
                    <div className="display-6 fw-bold">Live</div>
                    <p className="text-secondary mb-0">Table below updates request actions.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-lg">
              <div className="card-body p-4 p-lg-5">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                  <div>
                    <span className="badge text-bg-primary-subtle text-primary mb-2">
                      Requests Table
                    </span>
                    <h2 className="mb-1">Pickup Request Management</h2>
                    <p className="text-secondary mb-0">
                      Accept pending pickups and mark accepted requests as collected.
                    </p>
                  </div>
                  <span className="badge text-bg-success px-3 py-2">
                    Active dashboard
                  </span>
                </div>

                <ViewRequests embedded showHeader={false} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
