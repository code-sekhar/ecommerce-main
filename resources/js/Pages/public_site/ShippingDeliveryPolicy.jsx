import React from "react";
import "../../../css/ShippingDeliveryPolicy.css";

const ShippingDeliveryPolicy = () => {
    return (
        <section className="shipping-page">

            <div className="container">

                <div className="shipping-hero text-center">

                    <span className="legal-badge">
                        Shipping Information
                    </span>

                    <h1>
                        Shipping & Delivery Policy
                    </h1>

                    <p>
                        Learn about our dispatch process, shipping timelines,
                        tracking information, and delivery policies.
                    </p>

                </div>

                <div className="shipping-card">

                    <div className="shipping-section">

                        <h3>Dispatch Timeline</h3>

                        <p>
                            We aim to dispatch products within four working days,
                            maximizing warehouse efficiency. Due to multiple
                            warehouse locations, you may receive items in separate
                            packages based on availability.
                        </p>

                    </div>

                    <div className="shipping-section">

                        <h3>Standard Surface Shipping</h3>

                        <p>
                            Our usual mode of shipping ensures reliable delivery
                            of your products within a reasonable timeframe.
                        </p>

                    </div>

                    <div className="shipping-section">

                        <h3>Shipping Charges</h3>

                        <p>
                            Standard shipping charges will be mentioned on the
                            checkout page at the time of placing the order.
                        </p>

                    </div>

                    <div className="shipping-section">

                        <h3>Packaging</h3>

                        <p>
                            Before shipping, we conduct a thorough quality check
                            on the goods and packaging to ensure customer
                            satisfaction. Please note that the box might be
                            opened by our team for quality inspection.
                        </p>

                    </div>

                    <div className="shipping-section">

                        <h3>Tracking & Delivery</h3>

                        <p>
                            Each shipment’s tracking information will be
                            communicated via email. For registered users, the
                            orders area also contains tracking information
                            available under the profile section.
                        </p>

                        <p>
                            We use the best courier services to deliver the
                            products, but there might be delays beyond our
                            control. Due to this, order cancellations will not
                            be accepted.
                        </p>

                        <p>
                            The delivery time is determined by the provided
                            pincode and typically takes 2 to 15 working days.
                            The tracking details will show an estimated
                            delivery time.
                        </p>

                        <p>
                            If you do not want a specific courier service due to
                            issues in your area, please mention it in the order
                            notes. We will try to use other options, but
                            availability is not guaranteed.
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default ShippingDeliveryPolicy;