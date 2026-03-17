import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import API_BASE_URL from "../config/api";
import { useAuth } from "../context/AuthContext";

function StatCard({ tone, label, value, description }) {
  return (
    <div className="col-12 col-md-6 col-xl-3">
      <div className="card border-0 shadow-sm h-100">
        <div className="card-body">
          <div className={`${tone} fw-semibold text-uppercase small mb-2`}>{label}</div>
          <div className="display-6 fw-bold">{value}</div>
          <p className="text-secondary mb-0">{description}</p>
        </div>
      </div>
    </div>
  );
}

function Profile() {
  const { currentUser } = useAuth();
  const [requests, setRequests] = useState([]);
  const [wasteEntries, setWasteEntries] = useState([]);
  const [rewardHistory, setRewardHistory] = useState([]);

  useEffect(() => {
    try {
      setRewardHistory(JSON.parse(window.localStorage.getItem(`eco_reward_history_${currentUser?.id}`) || "[]"));
    } catch {
      setRewardHistory([]);
    }
  }, [currentUser]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [requestsRes, wasteRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/pickupRequests`),
          axios.get(`${API_BASE_URL}/waste`)
        ]);
        setRequests(requestsRes.data);
        setWasteEntries(wasteRes.data);
      } catch {
        setRequests([]);
        setWasteEntries([]);
      }
    };

    loadData();
  }, [currentUser]);

  const isAdmin = currentUser?.role === "admin";
  const isCollector = currentUser?.role === "collector";
  const isUser = currentUser?.role === "user";

  const userRequests = requests.filter((item) => item.userId === currentUser?.id);
  const userWasteEntries = wasteEntries.filter((item) => item.userId === currentUser?.id);

  const totalPoints = userWasteEntries.reduce((sum, item) => sum + Number(item.points || 0), 0);
  const totalWaste = userWasteEntries.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const completedRequests = userRequests.filter((item) => item.status === "Collected").length;
  const pendingRequests = userRequests.filter((item) => item.status === "Pending").length;

  const adminPending = requests.filter((item) => item.status === "Pending").length;
  const adminAccepted = requests.filter((item) => item.status === "Accepted").length;
  const adminCollected = requests.filter((item) => item.status === "Collected").length;
  const adminWeight = requests.reduce((sum, item) => sum + Number(item.weight || 0), 0);

  const collectorAssigned = requests.filter((item) => item.status === "Accepted").length;
  const collectorCompleted = requests.filter((item) => item.status === "Collected").length;
  const collectorPending = requests.filter((item) => item.status === "Pending").length;
  const collectorWeight = requests
    .filter((item) => item.status === "Accepted" || item.status === "Collected")
    .reduce((sum, item) => sum + Number(item.weight || 0), 0);

  const profileIntro = isAdmin
    ? "Review platform-wide pickup activity, request pipeline status, and operational throughput."
    : isCollector
      ? "Track collection workload, approved pickups, and completed field activity."
    : isUser
      ? "Manage your account summary, recycling activity, reward usage, and pickup performance from one page."
      : "Review your account and recent recycling platform activity.";

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-xl-11">
          <div className="card border-0 shadow-lg mb-4">
            <div className="card-body p-4 p-lg-5">
              <div className="row g-4 align-items-center">
                <div className="col-12 col-lg-8">
                  <span className="badge text-bg-success-subtle text-success mb-2">
                    {isAdmin ? "Admin Profile" : isCollector ? "Collector Profile" : isUser ? "User Profile" : "Profile"}
                  </span>
                  <h1 className="display-6 fw-bold mb-2">{currentUser?.name || currentUser?.username}</h1>
                  <p className="text-secondary mb-0">{profileIntro}</p>
                </div>
                <div className="col-12 col-lg-4">
                  <div className="card border-success-subtle bg-success bg-opacity-10">
                    <div className="card-body">
                      <div className="small text-success fw-semibold text-uppercase mb-2">Account</div>
                      <div className="fw-semibold">{currentUser?.email}</div>
                      <div className="text-secondary text-capitalize">{currentUser?.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {isAdmin ? (
            <>
              <div className="row g-4 mb-4">
                <StatCard
                  tone="text-warning"
                  label="Pending Review"
                  value={adminPending}
                  description="Requests waiting for admin action."
                />
                <StatCard
                  tone="text-primary"
                  label="Approved"
                  value={adminAccepted}
                  description="Requests assigned forward for collection."
                />
                <StatCard
                  tone="text-success"
                  label="Collected"
                  value={adminCollected}
                  description="Requests finished across the system."
                />
                <StatCard
                  tone="text-info"
                  label="Total Weight"
                  value={`${adminWeight} kg`}
                  description="Combined pickup volume recorded so far."
                />
              </div>

              <div className="row g-4">
                <div className="col-12 col-lg-7">
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      <h2 className="h4 mb-3">Latest Requests</h2>
                      {requests.length === 0 ? (
                        <p className="text-secondary mb-0">No request activity available yet.</p>
                      ) : (
                        <div className="table-responsive">
                          <table className="table align-middle mb-0">
                            <thead className="table-light">
                              <tr>
                                <th>User</th>
                                <th>Date</th>
                                <th>Waste Type</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {requests.slice(-6).reverse().map((item) => (
                                <tr key={item.id}>
                                  <td>{item.userName || item.userEmail || "Unknown"}</td>
                                  <td>{item.date}</td>
                                  <td>{item.wasteType}</td>
                                  <td>{item.status}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-5">
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      <h2 className="h4 mb-3">Waste Overview</h2>
                      {wasteEntries.length === 0 ? (
                        <p className="text-secondary mb-0">No waste records available yet.</p>
                      ) : (
                        <ul className="list-group list-group-flush">
                          <li className="list-group-item px-0 d-flex justify-content-between">
                            <span className="fw-semibold">Entries Logged</span>
                            <span>{wasteEntries.length}</span>
                          </li>
                          <li className="list-group-item px-0 d-flex justify-content-between">
                            <span className="fw-semibold">Plastic</span>
                            <span>{wasteEntries.filter((item) => item.wasteType === "Plastic").length}</span>
                          </li>
                          <li className="list-group-item px-0 d-flex justify-content-between">
                            <span className="fw-semibold">Paper</span>
                            <span>{wasteEntries.filter((item) => item.wasteType === "Paper").length}</span>
                          </li>
                          <li className="list-group-item px-0 d-flex justify-content-between">
                            <span className="fw-semibold">Glass</span>
                            <span>{wasteEntries.filter((item) => item.wasteType === "Glass").length}</span>
                          </li>
                          <li className="list-group-item px-0 d-flex justify-content-between">
                            <span className="fw-semibold">Metal</span>
                            <span>{wasteEntries.filter((item) => item.wasteType === "Metal").length}</span>
                          </li>
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : isCollector ? (
            <>
              <div className="row g-4 mb-4">
                <StatCard
                  tone="text-primary"
                  label="Assigned"
                  value={collectorAssigned}
                  description="Approved pickups ready for collector action."
                />
                <StatCard
                  tone="text-success"
                  label="Completed"
                  value={collectorCompleted}
                  description="Requests already marked as collected."
                />
                <StatCard
                  tone="text-warning"
                  label="Pending Admin"
                  value={collectorPending}
                  description="Requests not yet released for collection."
                />
                <StatCard
                  tone="text-info"
                  label="Collection Weight"
                  value={`${collectorWeight} kg`}
                  description="Pickup volume in active and completed collector flow."
                />
              </div>

              <div className="row g-4">
                <div className="col-12 col-lg-7">
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      <h2 className="h4 mb-3">Collection Queue</h2>
                      {requests.length === 0 ? (
                        <p className="text-secondary mb-0">No collection activity available yet.</p>
                      ) : (
                        <div className="table-responsive">
                          <table className="table align-middle mb-0">
                            <thead className="table-light">
                              <tr>
                                <th>Date</th>
                                <th>Location</th>
                                <th>Waste Type</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {requests
                                .filter((item) => item.status === "Accepted" || item.status === "Collected")
                                .slice(-6)
                                .reverse()
                                .map((item) => (
                                  <tr key={item.id}>
                                    <td>{item.date}</td>
                                    <td>{[item.zone, item.city].filter(Boolean).join(", ")}</td>
                                    <td>{item.wasteType}</td>
                                    <td>{item.status}</td>
                                  </tr>
                                ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-5">
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      <h2 className="h4 mb-3">Work Summary</h2>
                      <ul className="list-group list-group-flush">
                        <li className="list-group-item px-0 d-flex justify-content-between">
                          <span className="fw-semibold">Accepted Requests</span>
                          <span>{collectorAssigned}</span>
                        </li>
                        <li className="list-group-item px-0 d-flex justify-content-between">
                          <span className="fw-semibold">Collected Requests</span>
                          <span>{collectorCompleted}</span>
                        </li>
                        <li className="list-group-item px-0 d-flex justify-content-between">
                          <span className="fw-semibold">Plastic Jobs</span>
                          <span>{requests.filter((item) => item.wasteType === "Plastic" && (item.status === "Accepted" || item.status === "Collected")).length}</span>
                        </li>
                        <li className="list-group-item px-0 d-flex justify-content-between">
                          <span className="fw-semibold">Paper Jobs</span>
                          <span>{requests.filter((item) => item.wasteType === "Paper" && (item.status === "Accepted" || item.status === "Collected")).length}</span>
                        </li>
                        <li className="list-group-item px-0 d-flex justify-content-between">
                          <span className="fw-semibold">Glass + Metal Jobs</span>
                          <span>{requests.filter((item) => (item.wasteType === "Glass" || item.wasteType === "Metal") && (item.status === "Accepted" || item.status === "Collected")).length}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="row g-4 mb-4">
                <StatCard
                  tone="text-success"
                  label="Reward Points"
                  value={totalPoints}
                  description="Points earned from tracked waste entries."
                />
                <StatCard
                  tone="text-primary"
                  label="Waste Logged"
                  value={`${totalWaste} kg`}
                  description="Total recyclable quantity recorded."
                />
                <StatCard
                  tone="text-warning"
                  label="Pending Pickups"
                  value={pendingRequests}
                  description="Requests waiting for collection action."
                />
                <StatCard
                  tone="text-info"
                  label="Completed Pickups"
                  value={completedRequests}
                  description="Collected requests already completed."
                />
              </div>

              <div className="row g-4">
                <div className="col-12 col-lg-7">
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h2 className="h4 mb-0">Recent Pickup Activity</h2>
                        <Link to="/profile/pickup-activity" className="btn btn-outline-primary btn-sm">
                          View All
                        </Link>
                      </div>
                      {userRequests.length === 0 ? (
                        <p className="text-secondary mb-0">No pickup activity available yet.</p>
                      ) : (
                        <div className="table-responsive">
                          <table className="table align-middle mb-0">
                            <thead className="table-light">
                              <tr>
                                <th>Date</th>
                                <th>Waste Type</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {userRequests.slice(0, 5).map((item) => (
                                <tr key={item.id}>
                                  <td>{item.date}</td>
                                  <td>{item.wasteType}</td>
                                  <td>{item.status}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-5">
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h2 className="h4 mb-0">Reward History</h2>
                        <Link to="/profile/reward-history" className="btn btn-outline-success btn-sm">
                          View All
                        </Link>
                      </div>
                      {rewardHistory.length === 0 ? (
                        <p className="text-secondary mb-0">No rewards redeemed yet.</p>
                      ) : (
                        <ul className="list-group list-group-flush">
                          {rewardHistory.slice(-5).reverse().map((item) => (
                            <li key={item.id} className="list-group-item px-0">
                              <div className="fw-semibold">{item.name}</div>
                              <div className="text-secondary small">
                                {item.cost} points redeemed
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
