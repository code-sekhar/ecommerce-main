import React from "react";
import "../../../css/TermsConditions.css";


const TermsConditions = () => {
    return (
        <section className="terms-page">

            <div className="container">

                {/* Hero Section */}
                <div className="terms-hero text-center">

                    <span className="legal-badge">
                        Legal Information 
                    </span>

                    <h1>
                        Terms & Conditions
                    </h1>

                    <p>
                        Please read these terms and conditions carefully before
                        using our website and services.
                    </p>

                </div>

                {/* Premium Feature Cards */}

                <div className="row g-4 mb-5">

                    <div className="col-md-4">
                        <div className="feature-card">
                            <div className="icon-box">📜</div>
                            <h5>Terms of Use</h5>
                            <p>
                                Clear guidelines for using our platform and services.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="feature-card">
                            <div className="icon-box">⚖️</div>
                            <h5>Policy Compliance</h5>
                            <p>
                                Every order is governed by our company policies.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="feature-card">
                            <div className="icon-box">🛡️</div>
                            <h5>Customer Protection</h5>
                            <p>
                                Transparent policies for a secure shopping experience.
                            </p>
                        </div>
                    </div>

                </div>

                {/* Main Content */}

                <div className="terms-card">

                    <div className="terms-section">

                        <h3>
                            Terms & Condition
                        </h3>

                        <p>
                            'Biker Swag' provides its services to you subject to
                            the following terms and conditions. By accessing our
                            website or engaging in communication with our team
                            via calls, WhatsApp, emails, or any other means,
                            you agree to the following Terms and Conditions of Use.
                        </p>

                        <p>
                            We kindly request you to thoroughly review our
                            Privacy Policy, Returns Policy, Shipping policy,
                            Warranty Policy, and all other policies showcased on
                            our website. These policies are applicable to all
                            products sold through both online and offline modes.
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default TermsConditions;