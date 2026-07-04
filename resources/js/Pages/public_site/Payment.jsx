import React, { useEffect, useState } from "react";
import { router, Link } from "@inertiajs/react";
import axios from "axios";
import StepProgress from "@/Components/public_site_components/StepProgress.jsx";
import "../../../css/CartPage.css";

export default function Payment() {
  const [cartItems, setCartItems] = useState([]);
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [discountCode] = useState("BOOKRIDE50");

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = 5.0;
  const discount = 0;
  const grandTotal = total + shipping - discount;

  // 🧾 Razorpay Payment
  const handlePayment = async () => {
    try {
      const { data } = await axios.post(route("razorpay.create"), {
        amount: grandTotal,
      });

      const paymentDescription =
        selectedMethod === "emi"
          ? "EMI Payment Option"
          : selectedMethod === "upi"
          ? "UPI Payment"
          : "Card Payment";

      const options = {
        key: data.key,
        amount: data.amount * 100,
        currency: "INR",
        name: "Biker Swag",
        description: paymentDescription,
        order_id: data.order_id,
        handler: async function (response) {
            try {
            // await axios.post(route("razorpay.verify"), response);
                const verifyResponse = await axios.post(
            route("razorpay.verify"),
            response
        );

        const orderCode = verifyResponse.data.order_code;

        localStorage.removeItem("cart");

        window.dispatchEvent(new Event("cartUpdated"));

        router.visit(`/track-order/${orderCode}`);
        // Cart খালি করা
      //localStorage.removeItem("cart");
      //  window.dispatchEvent(new Event("cartUpdated"));

        // Track / success page এ redirect
       // router.visit(route("payment.success"));
    } catch (error) {
        console.error("Payment verification failed:", error);
        alert("Payment verification failed. Please try again.");
    }
},
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#ff3b3b",
        },
        method: {
          netbanking: true,
          card: true,
          upi: true,
          emi: true,
          wallet: true,
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (err) {
      console.error("Payment error:", err);
      alert("Payment failed. Please try again.");
    }
  };

  return (
    <div className="cart-page container-fluid bg-light py-4">
      <div className="container">
        {/* -------- Step Progress -------- */}
        <div className="row">
          <div className="col-lg-8">
            <div className="multisteep_sections mb-4">
              <StepProgress currentStep={3} />
            </div>
          </div>
        </div>

        <div className="row">
          {/* -------- LEFT SIDE -------- */}
          <div className="col-lg-8">
            <div className="card p-4 shadow-sm">
              <h4 className="fw-bold mb-3">Select Payment Method</h4>

              {/* Card Payment */}
              <div className="border rounded p-3 mb-3">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="paymentMethod"
                    id="card"
                    checked={selectedMethod === "card"}
                    onChange={() => setSelectedMethod("card")}
                  />
                  <label className="form-check-label fw-bold" htmlFor="card">
                    💳 Card Payment
                  </label>
                </div>
              </div>

              {/* EMI Option */}
              <div className="border rounded p-3 mb-3">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="paymentMethod"
                    id="emi"
                    checked={selectedMethod === "emi"}
                    onChange={() => setSelectedMethod("emi")}
                  />
                  <label className="form-check-label fw-bold" htmlFor="emi">
                    🧾 EMI Payment (via Razorpay)
                  </label>
                </div>
                {selectedMethod === "emi" && (
                  <p className="small text-muted mt-2">
                    Pay in easy monthly installments using your credit card.
                  </p>
                )}
              </div>

              {/* UPI Option */}
              <div className="border rounded p-3 mb-3">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="paymentMethod"
                    id="upi"
                    checked={selectedMethod === "upi"}
                    onChange={() => setSelectedMethod("upi")}
                  />
                  <label className="form-check-label fw-bold" htmlFor="upi">
                    🪙 UPI Payment (Google Pay, PhonePe, Paytm, etc.)
                  </label>
                </div>
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-between mt-4">
                <Link href={route("checkout.address")} className="btn btn-outline-dark">
                  Return to cart
                </Link>
                <button onClick={handlePayment} className="btn btn-danger">
                  Continue to Pay ₹{grandTotal.toFixed(2)}
                </button>
              </div>
            </div>
          </div>

          {/* -------- RIGHT SIDE -------- */}
          <div className="col-lg-4">
            <div className="card p-3 shadow-sm">
              <h6 className="mb-3 fw-bold">Price Summary</h6>

              <div className="d-flex justify-content-between">
                <span>Subtotal</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between text-danger">
                <span>Shipping</span>
                <span>₹{shipping.toFixed(2)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold">
                <span>Total Payable</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>

              <p className="text-muted small mt-3">
                Secure payment via Razorpay. Supports Card, EMI, and UPI.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
