import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";

function RewardRedeem() {
  const { currentUser } = useAuth();
  const [earnedPoints, setEarnedPoints] = useState(0);
  const rewardHistoryKey = `eco_reward_history_${currentUser?.id || "guest"}`;
  const [history, setHistory] = useState(() => {
    return [];
  });
  const [message, setMessage] = useState("");
  const { notify } = useNotifications();

  const rewards = [
    { id: 1, name: "Eco Bottle", cost: 120, image: "/images/bottle.jpg" },
    { id: 2, name: "Bamboo Brush", cost: 90, image: "/images/brush.jpg" },
    { id: 3, name: "Natural Cutlery Set", cost: 140, image: "/images/cutlery.jpg" },
    { id: 4, name: "Coconut Shell Bowl", cost: 160, image: "/images/coconutshell.jpg" },
    { id: 5, name: "Eco Basket", cost: 180, image: "/images/basket2.png" },
    { id: 6, name: "Recycled Floor Mat", cost: 220, image: "/images/floormat.jpg" }
  ];

  useEffect(() => {
    try {
      setHistory(JSON.parse(window.localStorage.getItem(rewardHistoryKey) || "[]"));
    } catch {
      setHistory([]);
    }
  }, [rewardHistoryKey]);

  useEffect(() => {
    const loadPoints = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/waste`);
        const total = res.data
          .filter((item) => item.userId === currentUser?.id)
          .reduce((sum, item) => sum + Number(item.points || 0), 0);
        setEarnedPoints(total);
      } catch {
        setEarnedPoints(0);
      }
    };

    loadPoints();
  }, [currentUser]);

  useEffect(() => {
    window.localStorage.setItem(rewardHistoryKey, JSON.stringify(history));
  }, [history, rewardHistoryKey]);

  const redeemedPoints = useMemo(
    () => history.reduce((sum, item) => sum + Number(item.cost || 0), 0),
    [history]
  );
  const availablePoints = Math.max(earnedPoints - redeemedPoints, 0);

  const redeemReward = (reward) => {
    if (availablePoints < reward.cost) {
      const failure = "Not enough points to redeem this reward.";
      setMessage(failure);
      notify({ title: "Reward unavailable", message: failure, variant: "danger" });
      return;
    }

    const redemption = {
      id: `reward-${Date.now()}`,
      userId: currentUser?.id,
      name: reward.name,
      cost: reward.cost
    };

    setHistory((current) => [...current, redemption]);
    setMessage(`You successfully redeemed ${reward.name}.`);
    notify({
      title: "Reward redeemed",
      message: `${reward.name} has been added to your reward history.`
    });
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-xl-10">
          <div className="card border-0 shadow-lg">
            <div className="card-body p-4 p-lg-5">
              <div className="text-center mb-4">
                <span className="badge text-bg-success-subtle text-success mb-2">Rewards</span>
                <h2 className="mb-2">Rewards Marketplace</h2>
                <p className="text-secondary mb-0">
                  Redeem your eco points for green actions and sustainable goodies.
                </p>
              </div>

              <div className="row g-3 justify-content-center mb-4">
                <div className="col-12 col-md-4">
                  <div className="card border-success-subtle bg-success bg-opacity-10 text-center h-100">
                    <div className="card-body">
                      <span className="text-success fw-semibold text-uppercase small d-block mb-1">
                        Earned Points
                      </span>
                      <strong className="display-6 mb-0">{earnedPoints}</strong>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="card border-primary-subtle bg-primary bg-opacity-10 text-center h-100">
                    <div className="card-body">
                      <span className="text-primary fw-semibold text-uppercase small d-block mb-1">
                        Redeemed
                      </span>
                      <strong className="display-6 mb-0">{redeemedPoints}</strong>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="card border-warning-subtle bg-warning bg-opacity-10 text-center h-100">
                    <div className="card-body">
                      <span className="text-warning-emphasis fw-semibold text-uppercase small d-block mb-1">
                        Available
                      </span>
                      <strong className="display-6 mb-0">{availablePoints}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row g-4">
                {rewards.map((reward) => (
                  <div className="col-12 col-sm-6 col-lg-4" key={reward.id}>
                    <article className="card h-100 border-0 shadow-sm">
                      <img
                        src={reward.image}
                        alt={reward.name}
                        className="card-img-top"
                        style={{ height: "220px", objectFit: "cover" }}
                      />
                      <div className="card-body d-flex flex-column">
                        <h3 className="h5 card-title">{reward.name}</h3>
                        <p className="text-secondary mb-3">{reward.cost} points</p>
                        <button
                          type="button"
                          className="btn btn-success btn-sm mt-auto align-self-start px-3"
                          onClick={() => redeemReward(reward)}
                        >
                          Redeem Now
                        </button>
                      </div>
                    </article>
                  </div>
                ))}
              </div>

              {message && (
                <div
                  className={`alert mt-4 mb-0 text-center ${message.includes("Not enough") ? "alert-danger" : "alert-success"}`}
                  role="alert"
                >
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RewardRedeem;
