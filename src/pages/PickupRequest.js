import { useMemo, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";

const locationOptions = [
  {
    city: "Karur",
    zones: ["Sengunthapuram", "Thanthonimalai", "Gandhigramam"],
    centers: ["Karur Eco Hub", "Green Point Karur"]
  },
  {
    city: "Trichy",
    zones: ["Srirangam", "Woraiyur", "Thillai Nagar"],
    centers: ["Trichy Recycle Point", "Cauvery Waste Center"]
  },
  {
    city: "Coimbatore",
    zones: ["Gandhipuram", "RS Puram", "Peelamedu"],
    centers: ["Coimbatore Circular Hub", "GreenLoop Coimbatore"]
  }
];

function PickupRequest() {
  const { currentUser } = useAuth();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [city, setCity] = useState("Karur");
  const [zone, setZone] = useState("Sengunthapuram");
  const [address, setAddress] = useState("");
  const [wasteType, setWasteType] = useState("");
  const [weight, setWeight] = useState("");
  const [remarks, setRemarks] = useState("");
  const [pickupImage, setPickupImage] = useState("");
  const [validated, setValidated] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const { notify } = useNotifications();

  const API = `${API_BASE_URL}/pickupRequests`;
  const selectedLocation = useMemo(
    () => locationOptions.find((item) => item.city === city) || locationOptions[0],
    [city]
  );

  const today = new Date().toISOString().split("T")[0];

  const readFile = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const compressed = await compressDataUrl(reader.result, 420, 45000);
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
        const baseWidth = Math.max(140, Math.round(img.width * baseRatio));
        const baseHeight = Math.max(140, Math.round(img.height * baseRatio));

        const scales = [1, 0.9, 0.8, 0.7, 0.6];
        const qualities = [0.65, 0.55, 0.45, 0.35];
        let fallback = "";

        for (const scale of scales) {
          const width = Math.max(140, Math.round(baseWidth * scale));
          const height = Math.max(140, Math.round(baseHeight * scale));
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

  const validateForm = () => {
    if (date < today) return "Pickup date cannot be in the past.";
    if (Number(weight) <= 0) return "Estimated weight must be greater than zero.";
    if (address.trim().length < 5) return "Address must be at least 5 characters.";
    return "";
  };

  const resetForm = () => {
    setDate("");
    setTime("");
    setAddress("");
    setWasteType("");
    setWeight("");
    setRemarks("");
    setPickupImage("");
    setFormError("");
    setValidated(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const validationMessage = validateForm();

    if (!form.checkValidity() || validationMessage) {
      e.stopPropagation();
      setValidated(true);
      setFormError(validationMessage);
      setFormSuccess("");
      return;
    }

    const newRequest = {
      userId: currentUser?.id,
      userName: currentUser?.name || currentUser?.username,
      userEmail: currentUser?.email,
      date,
      time,
      city,
      zone,
      address,
      wasteType,
      weight,
      remarks,
      status: "Pending"
    };

    if (pickupImage) {
      newRequest.pickupImage = pickupImage;
    }

    try {
      await axios.post(API, newRequest);
      setFormSuccess("Pickup request submitted successfully.");
      notify({
        title: "Pickup scheduled",
        message: `Your ${wasteType || "waste"} pickup request has been submitted.`
      });
      resetForm();
    } catch (error) {
      const message = `Failed to submit request: ${error.message}`;
      setFormError(message);
      setFormSuccess("");
      notify({ title: "Pickup failed", message, variant: "danger" });
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-xl-11">
          <div className="card border-0 shadow-lg">
            <div className="card-body p-4 p-lg-5">
              <div className="row g-4 align-items-start">
                <div className="col-12 col-lg-7">
                  <span className="badge text-bg-success-subtle text-success mb-2">
                    Pickup Request
                  </span>
                  <h1 className="display-6 fw-bold mb-2">Schedule Waste Pickup</h1>
                  <p className="text-secondary mb-0">
                    Book a pickup slot, upload a waste photo, and choose the nearest service area.
                  </p>

                  <div className="row g-3 mt-1">
                    <div className="col-12 col-md-6">
                      <div className="card border-success-subtle bg-success bg-opacity-10 h-100">
                        <div className="card-body">
                          <div className="text-success fw-semibold text-uppercase small mb-2">Nearest Centers</div>
                          <ul className="mb-0 ps-3">
                            {selectedLocation.centers.map((center) => (
                              <li key={center}>{center}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="card border-primary-subtle bg-primary bg-opacity-10 h-100">
                        <div className="card-body">
                          <div className="text-primary fw-semibold text-uppercase small mb-2">Coverage</div>
                          <div className="fw-semibold">{selectedLocation.city}</div>
                          <div className="text-secondary">{selectedLocation.zones.join(", ")}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-5">
                  <div className="ratio ratio-4x3 rounded overflow-hidden border">
                    <iframe
                      src={`https://www.google.com/maps?q=${encodeURIComponent(`${zone}, ${city}`)}&output=embed`}
                      title="Pickup area map"
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              </div>

              <hr className="my-4" />

              {formError && <div className="alert alert-danger">{formError}</div>}
              {formSuccess && <div className="alert alert-success">{formSuccess}</div>}

              <form noValidate onSubmit={handleSubmit} className={validated ? "was-validated" : ""}>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="pickup-date" className="form-label">Pickup Date</label>
                    <input
                      id="pickup-date"
                      type="date"
                      className="form-control"
                      min={today}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                    <div className="invalid-feedback">Choose a valid pickup date.</div>
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="pickup-time" className="form-label">Pickup Time</label>
                    <input
                      id="pickup-time"
                      type="time"
                      className="form-control"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                    />
                    <div className="invalid-feedback">Choose a pickup time.</div>
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="pickup-city" className="form-label">City</label>
                    <select
                      id="pickup-city"
                      className="form-select"
                      value={city}
                      onChange={(e) => {
                        const nextCity = e.target.value;
                        setCity(nextCity);
                        const nextLocation = locationOptions.find((item) => item.city === nextCity);
                        setZone(nextLocation?.zones[0] || "");
                      }}
                      required
                    >
                      {locationOptions.map((item) => (
                        <option key={item.city} value={item.city}>{item.city}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="pickup-zone" className="form-label">Zone</label>
                    <select
                      id="pickup-zone"
                      className="form-select"
                      value={zone}
                      onChange={(e) => setZone(e.target.value)}
                      required
                    >
                      {selectedLocation.zones.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-12">
                    <label htmlFor="pickup-address" className="form-label">Address</label>
                    <input
                      id="pickup-address"
                      type="text"
                      className="form-control"
                      placeholder="Street, landmark, and house details"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      minLength="5"
                      required
                    />
                    <div className="invalid-feedback">Enter a complete pickup address.</div>
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="pickup-weight" className="form-label">Estimated Weight (kg)</label>
                    <input
                      id="pickup-weight"
                      type="number"
                      className="form-control"
                      placeholder="e.g., 5"
                      min="1"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      required
                    />
                    <div className="invalid-feedback">Enter a valid weight greater than zero.</div>
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="waste-type" className="form-label">Waste Type</label>
                    <select
                      id="waste-type"
                      className="form-select"
                      value={wasteType}
                      onChange={(e) => setWasteType(e.target.value)}
                      required
                    >
                      <option value="">Select Waste Type</option>
                      <option>Plastic</option>
                      <option>Paper</option>
                      <option>Glass</option>
                      <option>Metal</option>
                    </select>
                    <div className="invalid-feedback">Choose a waste type.</div>
                  </div>

                  <div className="col-12 col-lg-6">
                    <label htmlFor="pickup-image" className="form-label">Waste Photo (optional)</label>
                    <input
                      id="pickup-image"
                      type="file"
                      accept="image/*"
                      className="form-control"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) {
                          setPickupImage("");
                          return;
                        }
                        try {
                          const result = await readFile(file);
                          setPickupImage(result);
                        } catch {
                          setPickupImage("");
                          setFormError("Could not process the image. Try a smaller photo.");
                        }
                      }}
                    />
                    <div className="form-text">Upload a photo to help the collector prepare.</div>
                  </div>

                  <div className="col-12 col-lg-6">
                    <label htmlFor="pickup-remarks" className="form-label">Remarks (optional)</label>
                    <textarea
                      id="pickup-remarks"
                      className="form-control"
                      rows="4"
                      placeholder="e.g., segregated bottles and cartons"
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                    />
                  </div>

                  {pickupImage && (
                    <div className="col-12">
                      <div className="card border-0 bg-light">
                        <div className="card-body">
                          <div className="fw-semibold mb-2">Image Preview</div>
                          <img
                            src={pickupImage}
                            alt="Pickup preview"
                            className="img-fluid rounded border"
                            style={{ maxHeight: "240px", objectFit: "cover" }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="col-12 text-center text-md-start">
                    <button type="submit" className="btn btn-success btn-sm px-4 py-2">
                      Schedule Waste Pickup
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PickupRequest;
