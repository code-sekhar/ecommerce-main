import React from "react";
import "../../../css/RefundPolicy.css";

const RefundPolicy = () => {
  return (
    <section className="refund-page">

      <div className="container">

        <div className="refund-hero text-center">

          <span className="legal-badge">
            Refund Information
          </span>

          <h1>
            Refund Policy
          </h1>

          <p>
            Please read our refund and return guidelines carefully before
            requesting a return or refund.
          </p>

        </div>

        <div className="refund-card">

          <div className="refund-section">
            <h3>Return Policy</h3>

            <p>
              We have a 2-day return policy, which means you have 2 days after
              receiving your item to request a return. Only defective and Wrong
              items can return.
            </p>
          </div>

          <div className="refund-section">
            <h3>Inspection & Unboxing Requirements</h3>

            <p>
              Please inspection the packaging while taking delivery and take a
              video of any damages or torn of packaging and the time of unboxing
              make a single video without cutting or pausing of product unboxing
              for return claim.
            </p>
          </div>

          <div className="refund-section">
            <h3>Eligibility for Return</h3>

            <p>
              To be eligible for a return, your item must be in the same
              condition that you received it, unworn or unused, with tags, and
              in its original packaging. You’ll also need the receipt or proof
              of purchase.
            </p>
          </div>

          <div className="refund-section">
            <h3>Return Process</h3>

            <p>
              To start a return, you can contact us, without our approval do
              not ship it back to us, it will not be acceptable. Please note
              that returns will need to be sent to our address on receiving
              confirmation from our end.
            </p>
          </div>

          <div className="refund-section">
            <h3>Refund Restrictions</h3>

            <p>
              Once order is placed & payment has been done, we dont have option
              for refund even if order has not been shipped. You can request
              support to apply for store credit which also is not compulsory
              that it will be approved.
            </p>
          </div>

          <div className="refund-section">
            <h3>Refund Approval & Processing</h3>

            <p>
              We will notify you once we’ve received and inspected your return
              which was pre approved for refund, and let you know if the refund
              was approved or not after QC.
            </p>

            <p>
              If approved, you’ll be automatically refunded on your original
              payment method within 10 business days. Please remember it can
              take some time for your bank or credit card company to process
              and post the refund too.
            </p>
          </div>

          <div className="refund-section">
            <h3>Delayed Refunds</h3>

            <p>
              If more than 15 business days have passed since we’ve approved
              your return, please contact us.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default RefundPolicy;