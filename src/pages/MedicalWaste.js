function MedicalWaste() {
    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-12 col-xl-10">
                    <div className="card border-0 shadow-lg overflow-hidden">
                        <img
                            src="/images/medicalwaste.jpg"
                            alt="medical waste"
                            className="card-img-top"
                            style={{ maxHeight: "420px", objectFit: "cover" }}
                        />
                        <div className="card-body p-4 p-lg-5">
                            <div className="text-center mb-5">
                                <span className="badge text-bg-danger-subtle text-danger mb-2">Waste Management Guide</span>
                                <h1 className="display-6 fw-bold">Medical Waste Management Guide</h1>
                                <p className="lead text-secondary mb-0">
                                    Medical waste refers to waste materials generated from hospitals, clinics, laboratories, and healthcare facilities. This includes used syringes, bandages, gloves, medicines, and other materials that may contain infectious agents. Proper disposal and management of medical waste is extremely important to prevent infections and environmental contamination.
                                </p>
                            </div>

                            <div className="row g-4">
                                <div className="col-12">
                                    <section className="card border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">What is Medical Waste?</h2>
                                        <p>Medical waste is waste generated during medical diagnosis, treatment, immunization, or research activities. These wastes can be hazardous because they may contain bacteria, viruses, chemicals, or radioactive substances.</p>
                                        <p className="mb-0">Healthcare facilities follow strict guidelines for handling and disposing medical waste to protect public health.</p>
                                    </div></section>
                                </div>

                                <div className="col-12">
                                    <section className="card border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">Why Proper Medical Waste Management is Important?</h2>
                                        <p>Improper disposal of medical waste can spread infectious diseases and contaminate the environment. Used needles and sharp objects can cause injuries, while contaminated materials can spread dangerous pathogens.</p>
                                        <p className="mb-0">Proper management ensures safe disposal and prevents risks to healthcare workers, waste handlers, and the general public.</p>
                                    </div></section>
                                </div>

                                <div className="col-12 col-lg-6">
                                    <section className="card h-100 border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">Common Types of Medical Waste</h2>
                                        <ul className="mb-0">
                                            <li>Used syringes and needles</li>
                                            <li>Bandages and cotton</li>
                                            <li>Disposable gloves and masks</li>
                                            <li>Expired medicines</li>
                                            <li>Laboratory waste</li>
                                        </ul>
                                    </div></section>
                                </div>

                                <div className="col-12 col-lg-6">
                                    <section className="card h-100 border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">Steps for Safe Medical Waste Disposal</h2>
                                        <ol className="mb-0">
                                            <li>Separate medical waste from general waste.</li>
                                            <li>Use color-coded bins for different waste types.</li>
                                            <li>Place sharp objects in puncture-proof containers.</li>
                                            <li>Transport waste safely to treatment facilities.</li>
                                            <li>Dispose waste through incineration or specialized treatment methods.</li>
                                        </ol>
                                    </div></section>
                                </div>

                                <div className="col-12">
                                    <section className="card border-0 bg-light"><div className="card-body">
                                        <h2 className="h4 mb-3">Medical Waste Categories</h2>
                                        <div className="table-responsive">
                                            <table className="table table-striped table-bordered align-middle mb-0">
                                                <thead className="table-danger">
                                                    <tr><th scope="col">Category</th><th scope="col">Description</th></tr>
                                                </thead>
                                                <tbody>
                                                    <tr><td>Infectious Waste</td><td>Materials contaminated with blood or body fluids</td></tr>
                                                    <tr><td>Sharps Waste</td><td>Needles, syringes, blades</td></tr>
                                                    <tr><td>Pharmaceutical Waste</td><td>Expired medicines and drugs</td></tr>
                                                    <tr><td>Chemical Waste</td><td>Disinfectants and laboratory chemicals</td></tr>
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
                                                src="https://www.youtube.com/embed/N1FeTxiXcgI?si=E_5txpa4Qepv9eEN&controls=0"
                                                title="Medical Waste Management"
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
                                            <li>Always use gloves when handling medical waste.</li>
                                            <li>Dispose sharp objects in puncture-proof containers.</li>
                                            <li>Follow hospital waste segregation guidelines.</li>
                                            <li>Never mix medical waste with household waste.</li>
                                        </ul>
                                    </div></section>
                                </div>

                                <div className="col-12 col-lg-6">
                                    <section className="card h-100 border-0 bg-info bg-opacity-10"><div className="card-body">
                                        <h2 className="h4 mb-3">Interesting Facts</h2>
                                        <ul className="mb-0">
                                            <li>Hospitals generate tons of medical waste every day.</li>
                                            <li>Improper disposal can spread infectious diseases.</li>
                                            <li>Color-coded waste bins help manage medical waste safely.</li>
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

export default MedicalWaste;
