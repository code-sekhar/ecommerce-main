import React from "react";
import "../../../css/AboutUs.css";

const AboutUs = () => {
    return (
        <section className="about-page">

            <div className="container">

                {/* Hero */}

                <div className="about-hero text-center">

                    <span className="about-badge ">
                        About Biker Swag
                    </span>

                    <h1 >
                        Built By Riders,
                        <span style={{ color: "#E20926" }}>
                            For Riders
                        </span>
                    </h1>

                </div>

                {/* Story Card */}

                <div className="about-card">

                    <div className="row align-items-center">

                        <div className="col-lg-7">

                            <h2>
                                About Us
                            </h2>

                            <p className="address">
                                Biker Swag <br />
                                Opposite HP Petrol Pump,
                                Motijhil, Domjur, Howrah,
                                West Bengal 711405
                            </p>

                            <p>
                                We are continuously striving to provide our riders
                                with reliable customer service that is of a high
                                standard – which is why we give great importance
                                to your views.
                            </p>

                            <p>
                                Everything on our website is handpicked and curated
                                only to serve you in the best possible way.
                            </p>

                            <p>
                                Biker Swag was founded in 2025 with a sole goal of
                                bringing the best possible shopping experience to
                                any enthusiast who visits us, in-store or online.
                            </p>

                        </div>

                        <div className="col-lg-5">

                            <div className="about-highlight">

                                <div className="highlight-item">
                                    <h3>2025</h3>
                                    <p>Founded</p>
                                </div>

                                <div className="highlight-item">
                                    <h3>100%</h3>
                                    <p>Handpicked Products</p>
                                </div>

                                <div className="highlight-item">
                                    <h3>24/7</h3>
                                    <p>Customer Focus</p>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Feature Section */}

                <div className="row g-4 mt-4">

                    <div className="col-md-4">
                        <div className="feature-card">
                            <div className="icon-circle">
                                🏍️
                            </div>

                            <h4>For Riders</h4>

                            <p>
                                Carefully selected products designed for riding
                                enthusiasts.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="feature-card">
                            <div className="icon-circle">
                                ⭐
                            </div>

                            <h4>Quality First</h4>

                            <p>
                                Every item is handpicked and curated before being
                                listed.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="feature-card">
                            <div className="icon-circle">
                                ❤️
                            </div>

                            <h4>Customer Focused</h4>

                            <p>
                                Your feedback helps us improve our services every
                                day.
                            </p>
                        </div>
                    </div>

                </div>

            </div>

        </section>
    );
};

export default AboutUs;