import React from "react";
import "../../../css/PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <section className="privacy-page">
      <div className="container">

        {/* Hero */}
        <div className="privacy-hero text-center">

          <span className="legal-badge">
            Legal Information
          </span>

          <h1>Privacy Policy</h1>

          <p>
            We value the trust you place in us and are committed to protecting
            your privacy through secure transactions and responsible data
            practices.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="row g-4 mb-5">

          <div className="col-md-4">
            <div className="feature-card">
              <div className="icon-box">
                🔒
              </div>
              <h5>Secure Transactions</h5>
              <p>
                Industry-standard security measures for safer shopping.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <div className="icon-box">
                🛡️
              </div>
              <h5>Data Protection</h5>
              <p>
                Your personal information remains protected and confidential.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <div className="icon-box">
                📄
              </div>
              <h5>Transparency</h5>
              <p>
                Clear and transparent privacy practices you can trust.
              </p>
            </div>
          </div>

        </div>

        {/* Privacy Content */}
        <div className="privacy-card">

          <div className="privacy-section">
            <h3>1. Acceptance of Policy</h3>

            <p>
              By accessing and using this website, you acknowledge and agree
              to the terms outlined in this Privacy Policy. If you do not
              agree with any part of this policy, please refrain from using
              our website or services.
            </p>
          </div>

          <div className="privacy-section">
            <h3>2. Consent to Information Usage</h3>

            <p>
              By using our website, you expressly consent to the collection,
              storage, and use of your personal information as described in
              this Privacy Policy. This policy forms an integral part of our
              Terms of Use.
            </p>
          </div>

          <div className="privacy-section">
            <h3>3. Information Security</h3>

            <p>
              We maintain industry-standard security measures to safeguard
              your personal information against unauthorized access,
              disclosure, alteration, or destruction.
            </p>
          </div>

          <div className="privacy-section">
            <h3>4. Data Collection & Processing</h3>

            <p>
              We may collect information provided directly by users,
              including contact details, account information, transaction
              data, and website usage statistics to improve our services and
              user experience.
            </p>
          </div>

          <div className="privacy-section">
            <h3>5. Updates to This Policy</h3>

            <p>
              Our Privacy Policy may be updated periodically to reflect
              changes in legal requirements, technology, or business
              operations. We encourage users to review this page regularly
              to stay informed about any updates.
            </p>
          </div>

          <div className="privacy-section">
            <h3>6. Contact Information</h3>

            <p>
              If you have any questions regarding this Privacy Policy or how
              your information is handled, please contact our support team.
            </p>
          </div>

          {/* Client Content */}
          <div className="important-note">

            <h3>Important Notes</h3>

            <ul>
              <li>
                You accept this Privacy Policy’s terms and conditions by
                accessing this website. Please avoid using or browsing our
                website if you disagree.
              </li>

              <li>
                You expressly agree to the use and disclosure of your
                personal information by us in the ways described in this
                Privacy Policy just by using the Website. The Terms of Use
                contain this Privacy Policy and are subject to them.
              </li>

              <li>
                Our privacy policies are subjected to change at any time.
                Please periodically review this policy to make sure you are
                aware of the updates.
              </li>
            </ul>

          </div>

        </div>

      </div>
    </section>
  );
};

export default PrivacyPolicy;
