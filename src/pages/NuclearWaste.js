function NuclearWasteGuide() {
    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-12 col-xl-10">
                    <div className="card border-0 shadow-lg overflow-hidden">
                        <img
                            src="/images/nuclearwaste.jpg"
                            alt="nuclear waste"
                            className="card-img-top"
                            style={{ maxHeight: "420px", objectFit: "cover" }}
                        />
                        <div className="card-body p-4 p-lg-5">
                            <div className="text-center mb-5">
                                <span className="badge text-bg-warning-subtle text-warning-emphasis mb-2">Waste Management Guide</span>
                                <h1 className="display-6 fw-bold">Nuclear Waste Management Guide</h1>
                                <p className="lead text-secondary mb-0">
                                    Nuclear waste refers to radioactive materials produced during nuclear power generation, medical treatments, scientific research, and nuclear weapon production. These materials remain radioactive for many years and must be handled carefully to protect humans and the environment.
                                </p>
                            </div>

                            <div className="row g-4">
                                <div className="col-12">
                                    <section className="card border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">What is Nuclear Waste?</h2>
                                        <p className="mb-0">Nuclear waste is the leftover radioactive material produced after using nuclear fuel in reactors or during medical and industrial applications. Because these materials emit radiation, they must be stored and managed safely.</p>
                                    </div></section>
                                </div>

                                <div className="col-12">
                                    <section className="card border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">Types of Nuclear Waste</h2>
                                        <ul className="mb-0">
                                            <li><strong>Low-Level Waste (LLW)</strong> - gloves, tools, clothing used in nuclear facilities.</li>
                                            <li><strong>Intermediate-Level Waste (ILW)</strong> - reactor components and chemical sludge.</li>
                                            <li><strong>High-Level Waste (HLW)</strong> - used nuclear fuel and highly radioactive materials.</li>
                                        </ul>
                                    </div></section>
                                </div>

                                <div className="col-12">
                                    <section className="card border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">Why Proper Nuclear Waste Management is Important?</h2>
                                        <p>Radioactive waste can pose serious health and environmental risks if not managed properly. Exposure to high radiation levels can damage cells, cause serious diseases, and contaminate soil and water.</p>
                                        <p className="mb-0">Proper nuclear waste management ensures that radioactive materials are isolated from the environment and safely stored for long periods.</p>
                                    </div></section>
                                </div>

                                <div className="col-12 col-lg-6">
                                    <section className="card h-100 border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">Steps in Nuclear Waste Management</h2>
                                        <ol className="mb-0">
                                            <li>Collection of radioactive waste from nuclear facilities.</li>
                                            <li>Classification based on radiation level.</li>
                                            <li>Temporary storage in secure containers.</li>
                                            <li>Treatment and conditioning to stabilize waste.</li>
                                            <li>Long-term storage in deep geological repositories.</li>
                                        </ol>
                                    </div></section>
                                </div>

                                <div className="col-12 col-lg-6">
                                    <section className="card h-100 border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">Environmental Benefits of Proper Management</h2>
                                        <ul className="mb-0">
                                            <li>Prevents radioactive contamination of soil and water.</li>
                                            <li>Protects wildlife and ecosystems.</li>
                                            <li>Ensures safe handling of radioactive materials.</li>
                                        </ul>
                                    </div></section>
                                </div>

                                <div className="col-12">
                                    <section className="card border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">Methods of Nuclear Waste Disposal</h2>
                                        <div className="table-responsive">
                                            <table className="table table-striped table-bordered align-middle mb-0">
                                                <thead className="table-warning">
                                                    <tr><th scope="col">Method</th><th scope="col">Description</th></tr>
                                                </thead>
                                                <tbody>
                                                    <tr><td>Deep Geological Storage</td><td>Waste is stored deep underground in stable rock formations.</td></tr>
                                                    <tr><td>Dry Cask Storage</td><td>Spent nuclear fuel is stored in sealed steel containers.</td></tr>
                                                    <tr><td>Reprocessing</td><td>Recovering reusable materials from used nuclear fuel.</td></tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div></section>
                                </div>

                                <div className="col-12">
                                    <section className="card border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">Educational Video</h2>
                                        <div className="ratio ratio-16x9">
                                            <iframe
                                                src="https://www.youtube.com/embed/imsRLscqTW0?si=rpyzeUrN2HALnvMU&controls=0"
                                                title="Nuclear Waste Management"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                referrerPolicy="strict-origin-when-cross-origin"
                                                allowFullScreen
                                            ></iframe>
                                        </div>
                                    </div></section>
                                </div>

                                <div className="col-12 col-lg-6">
                                    <section className="card h-100 border-0 bg-warning bg-opacity-10"><div className="card-body">
                                        <h2 className="h4 mb-3">Safety Tips</h2>
                                        <ul className="mb-0">
                                            <li>Only trained professionals should handle nuclear waste.</li>
                                            <li>Radioactive materials must be stored in sealed containers.</li>
                                            <li>Nuclear waste facilities must follow strict safety regulations.</li>
                                        </ul>
                                    </div></section>
                                </div>

                                <div className="col-12 col-lg-6">
                                    <section className="card h-100 border-0 bg-info bg-opacity-10"><div className="card-body">
                                        <h2 className="h4 mb-3">Interesting Facts</h2>
                                        <ul className="mb-0">
                                            <li>Nuclear power produces large amounts of energy with very little fuel.</li>
                                            <li>Some nuclear waste remains radioactive for thousands of years.</li>
                                            <li>Scientists are researching safer ways to store and recycle nuclear fuel.</li>
                                        </ul>
                                    </div></section>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default NuclearWasteGuide;
