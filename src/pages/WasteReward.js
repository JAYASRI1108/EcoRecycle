import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config/api";
import { useAuth } from "../context/AuthContext";

function WasteReward() {
    const { currentUser } = useAuth();
    const [wasteList, setWasteList] = useState([]);

    const API = `${API_BASE_URL}/waste`;

    useEffect(() => {
        const loadWaste = async () => {
            const res = await axios.get(API);
            setWasteList(res.data.filter((item) => item.userId === currentUser?.id));
        };

        loadWaste();
    }, [API, currentUser]);

    const deleteWaste = async (id) => {
        await axios.delete(`${API}/${id}`);
        const res = await axios.get(API);
        setWasteList(res.data.filter((item) => item.userId === currentUser?.id));
    };

    const totalWaste = wasteList.reduce((sum, item) => sum + Number(item.quantity), 0);
    const totalPoints = wasteList.reduce((sum, item) => sum + Number(item.points), 0);

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-12 col-xl-10">
                    <div className="card border-0 shadow-lg overflow-hidden">
                        <div className="card-body p-4 p-lg-5">
                            <div className="row justify-content-center align-items-center g-4 mb-4 text-center">
                                <div className="col-12 col-lg-8">
                                    <span className="badge text-bg-success-subtle text-success mb-2">
                                        Rewards Overview
                                    </span>
                                    <h2 className="mb-1">Waste Reward Dashboard</h2>
                                    <p className="text-secondary mb-3">
                                        Track collected waste, earned points, and next actions.
                                    </p>

                                    <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
                                        <Link to="/pickup" className="btn btn-success btn-sm px-3 py-2">
                                            Schedule Waste Pickup
                                        </Link>
                                        <Link to="/rewards" className="btn btn-primary btn-sm px-3 py-2">
                                            Redeem Rewards
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <div className="row g-3 mb-4">
                                <div className="col-12 col-md-6">
                                    <div className="card h-100 border-success-subtle bg-success bg-opacity-10">
                                        <div className="card-body">
                                            <p className="text-success fw-semibold text-uppercase small mb-2">
                                                Total Waste
                                            </p>
                                            <div className="display-6 fw-bold">{totalWaste} kg</div>
                                            <p className="text-secondary mb-0">
                                                Combined quantity recorded from all completed waste entries.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12 col-md-6">
                                    <div className="card h-100 border-primary-subtle bg-primary bg-opacity-10">
                                        <div className="card-body">
                                            <p className="text-primary fw-semibold text-uppercase small mb-2">
                                                Total Points
                                            </p>
                                            <div className="display-6 fw-bold">{totalPoints}</div>
                                            <p className="text-secondary mb-0">
                                                Reward points available from your current waste history.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="card border">
                                <div className="card-header bg-info-subtle text-info-emphasis d-flex justify-content-between align-items-center">
                                    <h3 className="h5 mb-0">Waste Entries</h3>
                                    <span className="badge text-bg-info">{wasteList.length} records</span>
                                </div>

                                <div className="table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead className="table-success">
                                            <tr>
                                                <th scope="col">Waste</th>
                                                <th scope="col">Quantity</th>
                                                <th scope="col">Points</th>
                                                <th scope="col" className="text-end">Action</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {wasteList.length > 0 ? (
                                                wasteList.map((item) => (
                                                    <tr key={item.id}>
                                                        <td className="fw-semibold">{item.wasteType}</td>
                                                        <td>{item.quantity} kg</td>
                                                        <td>
                                                            <span className="badge text-bg-success">
                                                                {item.points} pts
                                                            </span>
                                                        </td>
                                                        <td className="text-end">
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger btn-sm px-3 py-1"
                                                                onClick={() => deleteWaste(item.id)}
                                                            >
                                                                Delete
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="4" className="text-center py-5">
                                                        <div className="text-secondary mb-3">
                                                            No waste records yet.
                                                        </div>
                                                        <Link to="/pickup" className="btn btn-success btn-sm px-3 py-2">
                                                            Create Your First Pickup
                                                        </Link>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default WasteReward;
