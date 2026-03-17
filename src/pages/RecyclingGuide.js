import { Link } from "react-router-dom";

const wasteGuides = [
    {
        title: "Plastic",
        description: "Recycle bottles, containers, and bags to reduce plastic pollution.",
        image: "/images/plasticwaste.jpg",
        route: "/plastic",
    },
    {
        title: "Paper",
        description: "Sort newspapers, magazines, and cardboard for paper recycling.",
        image: "/images/paperwaste.jpg",
        route: "/paper",
    },
    {
        title: "Glass",
        description: "Clean and separate glass bottles and jars by color for recycling.",
        image: "/images/glasswaste.jpg",
        route: "/glass",
    },
    {
        title: "Nuclear Waste",
        description: "Handle radioactive materials with extreme care and proper disposal.",
        image: "/images/nuclearwaste.jpg",
        route: "/nuclear",
    },
    {
        title: "Organic Waste",
        description: "Compost food scraps and yard waste to create nutrient-rich soil.",
        image: "/images/organicwaste.jpg",
        route: "/organic",
    },
    {
        title: "E-Waste",
        description: "Recycle electronics to recover valuable materials and prevent pollution.",
        image: "/images/ewaste.jpg",
        route: "/ewaste",
    },
    {
        title: "Medical Waste",
        description: "Dispose of medical sharps and biohazards through specialized services.",
        image: "/images/medicalwaste.jpg",
        route: "/medical",
    },
];

function RecyclingGuide() {
    return (
        <div
            className="py-5"
            style={{
                minHeight: "100vh",
                background: "linear-gradient(180deg, #f5fbf6 0%, #eaf6ec 100%)",
            }}
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-xl-11">
                        <div className="text-center mb-5">
                            <span className="badge text-bg-success-subtle text-success mb-3 px-3 py-2">
                                Waste Categories
                            </span>
                            <h1 className="display-5 fw-bold text-success mb-3">Recycling Guide</h1>
                            <p className="lead text-secondary mb-0">
                                Select a waste type to learn how to recycle it properly.
                            </p>
                        </div>

                        <div className="row g-4">
                            {wasteGuides.map((guide) => (
                                <div className="col-12 col-md-6 col-lg-4" key={guide.title}>
                                    <Link
                                        to={guide.route}
                                        className="card h-100 border-0 shadow-lg text-decoration-none overflow-hidden"
                                    >
                                        <img
                                            src={guide.image}
                                            alt={guide.title}
                                            className="card-img-top"
                                            style={{ height: "220px", objectFit: "cover" }}
                                        />
                                        <div className="card-body d-flex flex-column">
                                            <h3 className="h5 text-success fw-bold mb-2">{guide.title}</h3>
                                            <p className="text-secondary mb-0">{guide.description}</p>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RecyclingGuide;
