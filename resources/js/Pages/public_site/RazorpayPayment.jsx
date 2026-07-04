import React from "react";

const RazorpayPayment = ({ data, amount, orderId, razorpayKey }) => {
  const handlePayment = (e) => {
    e.preventDefault();

    const options = {
      key: razorpayKey, // ✅ তোমার Razorpay Key
      amount: amount,
      currency: "INR",
      name: "Travel Booking",
      description: "Package Payment",
      image: "https://yourwebsite.com/logo.png",
      order_id: orderId,
      handler: function (response) {
        // ✅ Payment verify API এ পাঠানো
        fetch("/api/payment/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-CSRF-TOKEN": document
              .querySelector('meta[name="csrf-token"]')
              ?.getAttribute("content"),
          },
          body: JSON.stringify({
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            alert("Payment successful!");
             localStorage.removeItem("cart");
            window.dispatchEvent(new Event("cartUpdated")); // যদি কোন event listener থাকে
          })
          .catch((err) => {
            alert("Payment verification failed!");
            console.error(err);
          });
      },
      prefill: {
        name: data.name,
        email: data.email,
        contact: data.phone,
      },
      theme: {
        color: "#28a745",
      },
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #74ebd5 0%, #9face6 100%)",
      }}
    >
      <div className="card shadow-lg border-0 rounded-4 p-4 w-100" style={{ maxWidth: "500px" }}>
        <div className="bg-success text-white text-center rounded-3 py-3 mb-3">
          <h3>Confirm Your Payment</h3>
          <p>Review your details before proceeding</p>
        </div>

        <div className="px-3">
          <p><strong>👤 Name:</strong> {data.name}</p>
          <p><strong>📧 Email:</strong> {data.email}</p>
          <p><strong>📱 Phone:</strong> {data.phone}</p>
          <p><strong>🏙️ City:</strong> {data.city}</p>
          <p><strong>🎫 Package:</strong> {data.package_id}</p>
          <p><strong>🚗 Transport:</strong> {data.transport_type}</p>
          <p><strong>🧑‍🤝‍🧑 Trip Persons:</strong> {data.trip_person_number}</p>
          <p><strong>👶 Children:</strong> {data.children || 0}</p>
          <p><strong>📅 Trip Date:</strong> {data.trip_date}</p>

          <div className="text-center fw-bold fs-5 mb-3">
            💰 Amount: ₹{(amount / 100).toFixed(2)}
          </div>

          <button
            onClick={handlePayment}
            className="btn btn-success w-100 py-2 fs-5 fw-semibold rounded-3"
          >
            Pay Now ₹{(amount / 100).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RazorpayPayment;
