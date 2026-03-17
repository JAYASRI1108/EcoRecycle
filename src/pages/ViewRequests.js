import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";

function ViewRequests({ embedded = false, showHeader = true, roleView }) {
  const { currentUser } = useAuth();
  const [requests, setRequests] = useState([]);
  const defaultStatusFilter = roleView === "collector" ? "Accepted" : "all";
  const [statusFilter, setStatusFilter] = useState(defaultStatusFilter);
  const [wasteFilter, setWasteFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const { notify } = useNotifications();
  const API = `${API_BASE_URL}/pickupRequests`;

  useEffect(() => {
    setStatusFilter(defaultStatusFilter);
  }, [defaultStatusFilter]);

  const fetchRequests = useCallback(async () => {
    const res = await axios.get(API);
    setRequests(res.data);
  }, [API]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const updateStatus = async (id, status) => {
    await axios.patch(`${API}/${id}`, { status });

    if (status === "Accepted") {
      const req = requests.find((request) => request.id === id);
      const points = calculatePoints(req.wasteType, req.weight);
      const wasteEntry = {
        userId: req.userId,
        userName: req.userName,
        userEmail: req.userEmail,
        wasteType: req.wasteType,
        quantity: req.weight,
        points
      };
      await axios.post(`${API_BASE_URL}/waste`, wasteEntry);
      notify({
        title: "Pickup accepted",
        message: `${req.wasteType} pickup has been accepted.`
      });
    }

    if (status === "Collected") {
      notify({
        title: "Pickup collected",
        message: "The request has been marked as collected."
      });
    }

    fetchRequests();
  };

  const calculatePoints = (type, qty) => {
    qty = Number(qty);
    if (type === "Plastic") return qty * 10;
    if (type === "Paper") return qty * 5;
    if (type === "Glass") return qty * 8;
    if (type === "Metal") return qty * 12;
    return 0;
  };

  const getStatusBadgeClass = (status) => {
    if (status === "Pending") return "text-bg-warning";
    if (status === "Accepted") return "text-bg-primary";
    if (status === "Collected") return "text-bg-success";
    return "text-bg-secondary";
  };

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      const matchesRole =
        roleView === "collector"
            ? req.status === "Accepted" || req.status === "Collected" || req.status === "Pending"
            : true;
      const matchesStatus = statusFilter === "all" || req.status === statusFilter;
      const matchesWaste = wasteFilter === "all" || req.wasteType === wasteFilter;
      const matchesSearch =
        search.trim() === "" ||
        req.address?.toLowerCase().includes(search.toLowerCase()) ||
        req.city?.toLowerCase().includes(search.toLowerCase()) ||
        req.zone?.toLowerCase().includes(search.toLowerCase());
      const matchesDate = !dateFilter || req.date === dateFilter;
      return matchesRole && matchesStatus && matchesWaste && matchesSearch && matchesDate;
    });
  }, [requests, roleView, statusFilter, wasteFilter, search, dateFilter]);

  const headerBadge =
    roleView === "admin"
      ? "Admin Listing"
      : roleView === "collector"
        ? "Collector Listing"
        : "Pickup Management";
  const heading =
    roleView === "admin"
      ? "Admin Request Listing"
      : roleView === "collector"
        ? "Collector Request Listing"
        : "View Pickup Requests";
  const description =
    roleView === "admin"
      ? "Review submitted pickup requests, approve new work, and monitor request states."
      : roleView === "collector"
        ? "Track approved pickups, follow collection progress, and close completed work."
        : "Review incoming pickup requests and update collection status.";

  const totalPages = Math.max(1, Math.ceil(filteredRequests.length / pageSize));
  const paginatedRequests = filteredRequests.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    setPage(1);
  }, [statusFilter, wasteFilter, search, dateFilter, pageSize]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const headerContent = (
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
      <div>
        <span className="badge text-bg-info-subtle text-info mb-2">{headerBadge}</span>
        <h2 className="mb-1">{heading}</h2>
        <p className="text-secondary mb-0">
          {description}
        </p>
      </div>
      <div className="text-md-end">
        <span className="badge text-bg-info px-3 py-2">{filteredRequests.length} requests</span>
      </div>
    </div>
  );

  const tableContent = (
    <>
      {showHeader && headerContent}

      <div className="card border-0 bg-light mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-12 col-md-6 col-lg-3">
              <label className="form-label">Search Location</label>
              <input
                type="text"
                className="form-control"
                placeholder="Address, city, or zone"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="col-12 col-md-6 col-lg-2">
              <label className="form-label">Status</label>
              <select className="form-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Collected">Collected</option>
              </select>
            </div>
            <div className="col-12 col-md-6 col-lg-2">
              <label className="form-label">Waste Type</label>
              <select className="form-select" value={wasteFilter} onChange={(e) => setWasteFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="Plastic">Plastic</option>
                <option value="Paper">Paper</option>
                <option value="Glass">Glass</option>
                <option value="Metal">Metal</option>
              </select>
            </div>
            <div className="col-12 col-md-6 col-lg-2">
              <label className="form-label">Date</label>
              <input type="date" className="form-control" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
            </div>
            <div className="col-12 col-md-6 col-lg-2">
              <label className="form-label">Rows</label>
              <select className="form-select" value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="15">15</option>
              </select>
            </div>
            <div className="col-12 col-lg-1 d-flex align-items-end">
              <button
                type="button"
                className="btn btn-outline-secondary w-100"
                onClick={() => {
                  setStatusFilter(defaultStatusFilter);
                  setWasteFilter("all");
                  setSearch("");
                  setDateFilter("");
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-success">
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Location</th>
              <th scope="col">Waste Type</th>
              <th scope="col">Weight</th>
              <th scope="col">Status</th>
              <th scope="col">Image</th>
              <th scope="col" className="text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRequests.length > 0 ? (
              paginatedRequests.map((req) => (
                <tr key={req.id}>
                  <td>
                    <div>{req.date}</div>
                    <div className="text-secondary small">{req.time}</div>
                  </td>
                  <td>
                    <div className="fw-semibold">{req.address}</div>
                    <div className="text-secondary small">{[req.zone, req.city].filter(Boolean).join(", ")}</div>
                  </td>
                  <td className="fw-semibold">{req.wasteType}</td>
                  <td>{req.weight} kg</td>
                  <td>
                    <span className={`badge ${getStatusBadgeClass(req.status)}`}>{req.status}</span>
                  </td>
                  <td>
                    {req.pickupImage ? (
                      <img
                        src={req.pickupImage}
                        alt="Pickup waste"
                        className="rounded border"
                        style={{ width: "56px", height: "56px", objectFit: "cover" }}
                      />
                    ) : (
                      <span className="text-secondary small">No image</span>
                    )}
                  </td>
                  <td className="text-end">
                    {req.status === "Pending" && currentUser?.role === "admin" && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm px-3"
                        onClick={() => updateStatus(req.id, "Accepted")}
                      >
                        Accept
                      </button>
                    )}
                    {req.status === "Accepted" && currentUser?.role === "collector" && (
                      <button
                        type="button"
                        className="btn btn-success btn-sm px-3"
                        onClick={() => updateStatus(req.id, "Collected")}
                      >
                        Mark Collected
                      </button>
                    )}
                    {req.status === "Collected" && (
                      <span className="text-success fw-semibold">Completed</span>
                    )}
                    {req.status === "Pending" && currentUser?.role === "collector" && (
                      <span className="text-secondary small">Waiting for admin</span>
                    )}
                    {req.status === "Accepted" && currentUser?.role === "admin" && (
                      <span className="text-secondary small">Assigned to collector</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-5 text-secondary">
                  No pickup requests match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mt-4">
        <div className="text-secondary small">
          Page {totalPages === 0 ? 0 : page} of {totalPages}
        </div>
        <div className="btn-group">
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={() => setPage((current) => Math.max(current - 1, 1))}
            disabled={page === 1}
          >
            Previous
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={() => setPage((current) => Math.min(current + 1, totalPages))}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );

  if (embedded) {
    return tableContent;
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-xl-11">
          <div className="card border-0 shadow-lg">
            <div className="card-body p-4 p-lg-5">{tableContent}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewRequests;
