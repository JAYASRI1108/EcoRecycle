import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchRewardHistory } from "../utils/apiData";

function UserRewardHistoryPage() {
  const { currentUser } = useAuth();
  const [rewardHistory, setRewardHistory] = useState([]);

  useEffect(() => {
    if (!currentUser?.id) {
      setRewardHistory([]);
      return;
    }

    fetchRewardHistory()
      .then((items) => setRewardHistory(items.filter((item) => item.userId === currentUser.id)))
      .catch(() => setRewardHistory([]));
  }, [currentUser]);

  const totalRedeemedPoints = rewardHistory.reduce((sum, item) => sum + Number(item.cost || 0), 0);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-xl-9">
          <div className="card border-0 shadow-lg mb-4">
            <div className="card-body p-4 p-lg-5">
              <div className="row g-4 align-items-center">
                <div className="col-12 col-lg-8">
                  <span className="badge text-bg-success-subtle text-success mb-2">User Rewards</span>
                  <h1 className="display-6 fw-bold mb-2">All Reward History</h1>
                  <p className="text-secondary mb-0">
                    Full list of rewards you have redeemed using your eco points.
                  </p>
                </div>
                <div className="col-12 col-lg-4">
                  <div className="d-grid gap-2 d-sm-flex justify-content-lg-end">
                    <Link to="/profile" className="btn btn-outline-secondary">
                      Back to Profile
                    </Link>
                    <Link to="/rewards" className="btn btn-success">
                      Redeem More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-12 col-md-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="text-success fw-semibold text-uppercase small mb-2">Rewards Redeemed</div>
                  <div className="display-6 fw-bold">{rewardHistory.length}</div>
                  <p className="text-secondary mb-0">Total number of redeemed reward items.</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="text-primary fw-semibold text-uppercase small mb-2">Points Used</div>
                  <div className="display-6 fw-bold">{totalRedeemedPoints}</div>
                  <p className="text-secondary mb-0">Combined points spent across all rewards.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-lg">
            <div className="card-body p-4 p-lg-5">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                <div>
                  <span className="badge text-bg-light border text-success mb-2">Reward Listing</span>
                  <h2 className="mb-1">Redeemed Rewards</h2>
                  <p className="text-secondary mb-0">
                    Browse every reward redemption recorded for your account.
                  </p>
                </div>
                <span className="badge text-bg-success px-3 py-2">{rewardHistory.length} rewards</span>
              </div>

              {rewardHistory.length === 0 ? (
                <div className="alert alert-light border mb-0">No rewards redeemed yet.</div>
              ) : (
                <div className="list-group list-group-flush">
                  {rewardHistory.slice().reverse().map((item) => (
                    <div key={item.id} className="list-group-item px-0 py-3 d-flex justify-content-between align-items-start gap-3">
                      <div>
                        <div className="fw-semibold fs-5">{item.name}</div>
                        <div className="text-secondary small">Reward ID: {item.id}</div>
                      </div>
                      <div className="text-end">
                        <span className="badge text-bg-success px-3 py-2">{item.cost} points</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserRewardHistoryPage;
