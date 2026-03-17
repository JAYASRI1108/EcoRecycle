import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
import { useNotifications } from "../context/NotificationContext";
import { useAuth } from "../context/AuthContext";

function CleanAreaChallenge() {
  const [beforeImage, setBeforeImage] = useState(null);
  const [afterImage, setAfterImage] = useState(null);
  const [challenges, setChallenges] = useState([]);
  const beforeInputRef = useRef(null);
  const afterInputRef = useRef(null);
  const { notify } = useNotifications();
  const { currentUser } = useAuth();
  const API = `${API_BASE_URL}/challenges`;

  const fetchChallenges = useCallback(async () => {
    try {
      const res = await axios.get(API);
      const userChallenges = Array.isArray(res.data)
        ? res.data.filter((item) => item.userId === currentUser?.id)
        : [];
      setChallenges(userChallenges);
    } catch (error) {
      console.error("Failed to load challenges:", error);
    }
  }, [API, currentUser?.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser?.id) {
      notify({
        title: "Sign in required",
        message: "Please sign in to submit a clean area challenge.",
        variant: "danger"
      });
      return;
    }

    if (!beforeImage || !afterImage) {
      notify({ title: "Upload required", message: "Upload both before and after images.", variant: "danger" });
      return;
    }

    try {
      await axios.post(API, {
        userId: currentUser.id,
        userName: currentUser.name || currentUser.username,
        userEmail: currentUser.email,
        before: beforeImage,
        after: afterImage,
      });

      fetchChallenges();
      setBeforeImage(null);
      setAfterImage(null);
      if (beforeInputRef.current) beforeInputRef.current.value = "";
      if (afterInputRef.current) afterInputRef.current.value = "";
      notify({ title: "Challenge saved", message: "Your cleanup challenge has been submitted." });
    } catch (error) {
      notify({
        title: "Challenge failed",
        message: "Failed to save challenge. Please try a smaller image.",
        variant: "danger"
      });
      console.error("Submit failed:", error);
    }
  };

  const deleteChallenge = async (id) => {
    try {
      const challenge = challenges.find((item) => item.id === id);
      if (!challenge || challenge.userId !== currentUser?.id) {
        notify({
          title: "Delete blocked",
          message: "You can only delete your own submissions.",
          variant: "danger"
        });
        return;
      }

      await axios.delete(`${API}/${id}`);
      fetchChallenges();
      notify({ title: "Submission deleted", message: "Challenge entry removed successfully.", variant: "secondary" });
    } catch (error) {
      notify({ title: "Delete failed", message: "Failed to delete challenge.", variant: "danger" });
      console.error("Delete failed:", error);
    }
  };

  useEffect(() => {
    fetchChallenges();
  }, [fetchChallenges]);

  const fileToDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const compressed = await compressDataUrl(reader.result, 420, 35000);
          resolve(compressed);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const compressDataUrl = (dataUrl, maxSize, maxChars) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const baseRatio = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const baseWidth = Math.max(120, Math.round(img.width * baseRatio));
        const baseHeight = Math.max(120, Math.round(img.height * baseRatio));

        const scales = [1, 0.9, 0.8, 0.7, 0.6];
        const qualities = [0.62, 0.5, 0.42, 0.34, 0.28];
        let fallback = "";

        for (const scale of scales) {
          const width = Math.max(120, Math.round(baseWidth * scale));
          const height = Math.max(120, Math.round(baseHeight * scale));
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Canvas not supported"));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);

          for (const quality of qualities) {
            const output = canvas.toDataURL("image/jpeg", quality);
            fallback = output;
            if (output.length <= maxChars) {
              resolve(output);
              return;
            }
          }
        }

        resolve(fallback);
      };
      img.onerror = reject;
      img.src = dataUrl;
    });

  return (
    <div
      className="py-5"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #f6fcf8 0%, #eef6ff 100%)",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <div className="card border-0 shadow-lg" style={{ backgroundColor: "#fdfefe" }}>
              <div className="card-body p-4 p-lg-5">
                <div className="text-center mb-4">
                  <span className="badge bg-success-subtle text-success-emphasis border border-success-subtle mb-3 px-3 py-2">
                    Community Impact
                  </span>
                  <h2 className="fw-bold mb-2">Clean Area Challenge</h2>
                  <p className="text-secondary mb-0">
                    Upload before and after photos to showcase your local cleanup work.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="row g-3 align-items-end mb-4 p-3 rounded-4 border"
                  style={{ background: "linear-gradient(135deg, #f3fbf5 0%, #eef6ff 100%)" }}
                >
                  <div className="col-12 col-md-5">
                    <label htmlFor="before-photo" className="form-label fw-semibold">
                      Before Photo
                    </label>
                    <input
                      id="before-photo"
                      type="file"
                      accept="image/*"
                      ref={beforeInputRef}
                      className="form-control"
                      onChange={async (e) => {
                        const file = e.target.files && e.target.files[0];
                        if (!file) {
                          setBeforeImage(null);
                          return;
                        }
                        const dataUrl = await fileToDataUrl(file);
                        setBeforeImage(dataUrl);
                      }}
                    />
                  </div>

                  <div className="col-12 col-md-5">
                    <label htmlFor="after-photo" className="form-label fw-semibold">
                      After Photo
                    </label>
                    <input
                      id="after-photo"
                      type="file"
                      accept="image/*"
                      ref={afterInputRef}
                      className="form-control"
                      onChange={async (e) => {
                        const file = e.target.files && e.target.files[0];
                        if (!file) {
                          setAfterImage(null);
                          return;
                        }
                        const dataUrl = await fileToDataUrl(file);
                        setAfterImage(dataUrl);
                      }}
                    />
                  </div>

                  <div className="col-12 col-md-2 d-grid">
                    <button type="submit" className="btn btn-success">
                      Submit
                    </button>
                  </div>
                </form>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h3 className="h4 mb-0">Cleaned Areas</h3>
                  <span className="badge text-bg-info">{challenges.length} submissions</span>
                </div>

                {challenges.length === 0 ? (
                  <div className="alert alert-light border text-secondary mb-0">
                    No submissions yet. Add your first challenge.
                  </div>
                ) : (
                  <div className="row g-4">
                    {challenges.map((item) => (
                      <div className="col-12 col-lg-6" key={item.id}>
                        <div
                          className="card h-100 border shadow-sm"
                          style={{ background: "linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)" }}
                        >
                          <div className="card-body">
                            <div className="row g-3">
                              <div className="col-12 col-sm-6">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                  <h4 className="h6 text-success fw-bold mb-0">Before</h4>
                                  <span className="badge bg-success-subtle text-success-emphasis">Original</span>
                                </div>
                                <img
                                  src={item.before}
                                  alt="Before cleanup"
                                  className="img-fluid rounded border w-100"
                                  style={{ height: "200px", objectFit: "cover", backgroundColor: "#eef8f1" }}
                                />
                              </div>
                              <div className="col-12 col-sm-6">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                  <h4 className="h6 text-primary fw-bold mb-0">After</h4>
                                  <span className="badge bg-primary-subtle text-primary-emphasis">Cleaned</span>
                                </div>
                                <img
                                  src={item.after}
                                  alt="After cleanup"
                                  className="img-fluid rounded border w-100"
                                  style={{ height: "200px", objectFit: "cover", backgroundColor: "#eef4ff" }}
                                />
                              </div>
                            </div>

                            <div className="d-flex justify-content-end mt-3">
                              <button
                                type="button"
                                className="btn btn-outline-danger btn-sm"
                                onClick={() => deleteChallenge(item.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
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
    </div>
  );
}

export default CleanAreaChallenge;
