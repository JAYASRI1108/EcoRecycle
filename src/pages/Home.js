import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Home.css";

const wasteSlides = [
    {
        title: "Organic Waste Management",
        description:
            "Food scraps, peels, and kitchen leftovers can be converted into useful resources instead of ending up in landfills.",
        points: ["Composting", "Biogas", "OWC Machine"],
        image: "/images/organicwaste.jpg",
        route: "/organic",
    },
    {
        title: "Plastic Waste Management",
        description:
            "Reduce plastic leakage by sorting bottles, packaging, and containers for recycling and safe reuse practices.",
        points: ["PET/HDPE Segregation", "Recycling Process", "Reuse Methods"],
        image: "/images/plasticwaste.jpg",
        route: "/plastic",
    },
    {
        title: "E-Waste Management",
        description:
            "Old electronics contain valuable materials and harmful components, so proper collection and processing are essential.",
        points: ["Safe Collection", "Component Recovery", "Certified Disposal"],
        image: "/images/ewaste.jpg",
        route: "/ewaste",
    },
    {
        title: "Paper Waste Management",
        description:
            "Paper can be recycled multiple times to reduce tree cutting and energy use when managed through dry waste streams.",
        points: ["Source Segregation", "Pulp Recycling", "Low-Contamination Sorting"],
        image: "/images/paperwaste.jpg",
        route: "/paper",
    },
];

const ecoProducts = [
    { id: 1, name: "Eco Bottle", subtitle: "Reusable and lightweight", image: "/images/bottle.jpg" },
    { id: 2, name: "Bamboo Brush", subtitle: "Plastic-free daily care", image: "/images/brush.jpg" },
    { id: 3, name: "Natural Cutlery", subtitle: "Carry your zero-waste kit", image: "/images/cutlery.jpg" },
    { id: 4, name: "Coconut Shell Bowl", subtitle: "Handcrafted from nature", image: "/images/coconutshell.jpg" },
    { id: 5, name: "Eco Basket", subtitle: "Durable multipurpose storage", image: "/images/basket2.png" },
    { id: 6, name: "Recycled Floor Mat", subtitle: "Made from reclaimed fibers", image: "/images/floormat.jpg" },
];

const services = [
    {
        id: 1,
        title: "Doorstep Waste Pickup",
        desc: "Schedule convenient pickup for segregated household recyclables and organic waste.",
        type: "individual",
    },
    {
        id: 2,
        title: "EPR Compliance Support",
        desc: "Support collection tracking and compliance-ready reporting for plastic and e-waste streams.",
        type: "organisation",
    },
    {
        id: 3,
        title: "Zero Waste Society Program",
        desc: "Community-focused waste segregation workflows for apartments and gated communities.",
        type: "individual",
    },
    {
        id: 4,
        title: "Secure Document Recycling",
        desc: "Safe shredding and responsible paper recovery for schools, offices, and institutions.",
        type: "organisation",
    },
    {
        id: 5,
        title: "Circular Economy Campaigns",
        desc: "Design and execute awareness drives around reuse, recycling, and reward-based participation.",
        type: "organisation",
    },
    {
        id: 6,
        title: "Reward Redemption Program",
        desc: "Convert your earned points into curated eco products and sustainability benefits.",
        type: "individual",
    },
];

function Home() {
    const { currentUser } = useAuth();
    const [activeSlide, setActiveSlide] = useState(0);
    const [serviceFilter, setServiceFilter] = useState("all");
    const current = wasteSlides[activeSlide];
    const visibleServices =
        serviceFilter === "all"
            ? services
            : services.filter((item) => item.type === serviceFilter);
    const heroPrimaryAction =
        currentUser?.role === "admin"
            ? { to: "/admin/dashboard", label: "Open Admin Dashboard" }
            : currentUser?.role === "collector"
                ? { to: "/collector/dashboard", label: "Open Collector Dashboard" }
                : { to: "/waste", label: "Start Recycling" };
    const heroSecondaryAction =
        currentUser?.role === "admin"
            ? { to: "/admin/requests", label: "Manage Requests" }
            : currentUser?.role === "collector"
                ? { to: "/collector/requests", label: "View Collection List" }
                : { to: "/recycling", label: "Learn Recycling Guide" };

    const goNext = () => {
        setActiveSlide((prev) => (prev + 1) % wasteSlides.length);
    };

    const goPrev = () => {
        setActiveSlide((prev) => (prev - 1 + wasteSlides.length) % wasteSlides.length);
    };

    return (
        <div>
            <section
                className="hero"
                style={{
                    backgroundImage: "url('/images/recycle.png')",
                }}
            >
                <div className="hero-content">
                    <h1>
                        Transforming Waste <br />
                        <span>into Green Opportunities</span>
                    </h1>

                    <p>
                        Our platform helps users recycle responsibly, schedule waste pickups,
                        learn recycling methods, and earn eco rewards for sustainable actions.
                    </p>

                    <div className="hero-buttons">
                        <Link to={heroPrimaryAction.to} className="primary-btn">
                            {heroPrimaryAction.label}
                        </Link>

                        <Link to={heroSecondaryAction.to} className="secondary-btn">
                            {heroSecondaryAction.label}
                        </Link>
                    </div>
                </div>
            </section>

            <section className="waste-showcase">
                <div className="showcase-header">
                    <h2>Smart Waste Solutions</h2>
                    <p>
                        Explore practical waste management methods and learn how each waste type can be handled responsibly.
                    </p>
                </div>

                <button className="slide-arrow left" onClick={goPrev} aria-label="Previous">
                    &#8249;
                </button>

                <div className="waste-slide">
                    <div className="waste-info">
                        <div className="waste-icon">Eco</div>
                        <h2>{current.title}</h2>
                        <p>{current.description}</p>

                        <ul>
                            {current.points.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>

                        <Link to={current.route} className="learn-more">
                            Learn More
                        </Link>
                    </div>

                    <div className="waste-image-panel">
                        <img src={current.image} alt={current.title} />
                    </div>
                </div>

                <button className="slide-arrow right" onClick={goNext} aria-label="Next">
                    &#8250;
                </button>

                <div className="slide-dots">
                    {wasteSlides.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === activeSlide ? "active" : ""}`}
                            onClick={() => setActiveSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </section>

            <section className="ai-solution-section">
                <div className="ai-layout">
                    <div className="ai-content">
                        <span className="ai-tag">AI-POWERED SOLUTIONS</span>
                        <h2>
                            Retrofittable, robust and reliable AI waste sorting systems.
                        </h2>
                        <p>
                            Our platform combines pickup scheduling, recycling guides, and
                            rewards with smart workflow support to improve segregation quality
                            and reduce landfill overflow.
                        </p>
                        <Link to="/recycling" className="ai-learn-btn">
                            Learn more
                        </Link>
                    </div>

                    <div className="ai-video-frame">
                        <iframe
                            src="https://www.youtube.com/embed/6jQ7y_qQYUA"
                            title="AI Waste Sorting"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            </section>

            <section className="products-section">
                <div className="products-inner">
                    <h2>Eco Products</h2>
                    <p>Redeem your points for practical, eco-friendly products.</p>

                    <div className="products-grid">
                        {ecoProducts.map((product) => (
                            <article className="product-card" key={product.id}>
                                <img src={product.image} alt={product.name} />
                                <div className="product-overlay">
                                    <h3>{product.name}</h3>
                                    <p>{product.subtitle}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="services-section">
                <div className="services-inner">
                    <h2>Our Services</h2>
                    <p>
                        Attaining <span>sustainable solutions</span> with practical and scalable support.
                    </p>

                    <div className="service-tabs">
                        <button
                            className={serviceFilter === "all" ? "tab-btn active" : "tab-btn"}
                            onClick={() => setServiceFilter("all")}
                        >
                            All services
                        </button>
                        <button
                            className={serviceFilter === "individual" ? "tab-btn active" : "tab-btn"}
                            onClick={() => setServiceFilter("individual")}
                        >
                            For Individuals
                        </button>
                        <button
                            className={serviceFilter === "organisation" ? "tab-btn active" : "tab-btn"}
                            onClick={() => setServiceFilter("organisation")}
                        >
                            For Organisations
                        </button>
                    </div>

                    <div className="services-grid">
                        {visibleServices.map((service) => (
                            <article className="service-card" key={service.id}>
                                <div>
                                    <h3>{service.title}</h3>
                                    <p>{service.desc}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="contact-section">
                <div className="contact-inner">
                    <div className="contact-copy">
                        <h2>Contact Us</h2>
                        <p>
                            Have questions about pickups, rewards, or recycling support? Reach out and our team will help you.
                        </p>
                        <div className="contact-points">
                            <p>Email: support@ecoflow.in</p>
                            <p>Phone: xxxxxxx</p>
                            <p>Address: Karur, Tamil Nadu</p>
                        </div>
                    </div>

                    <form className="contact-form">
                        <input type="text" placeholder="Your Name" />
                        <input type="email" placeholder="Your Email" />
                        <textarea rows="4" placeholder="Your Message"></textarea>
                        <button type="button">Send Message</button>
                    </form>
                </div>
            </section>
        </div>
    );
}

export default Home;
