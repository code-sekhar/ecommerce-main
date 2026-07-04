// import React, { useState } from "react";
// import { useForm, Link, usePage } from "@inertiajs/react";

// export default function AddAddress() {
//   const { props } = usePage();
//   const address = props.address || {};

//   const { data, setData, post, processing, errors } = useForm({
//     id: address.id || "",
//     owner_name: address.owner_name || "",
//     address: address.address || "",
//     city: address.city || "",
//     state: address.state || "",
//     zip: address.zip || "",
//     phone: address.phone || "",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     post(route("checkout.save-address"));
//   };

//   return (
//     <div className="container mt-4">
//       <h2>{data.id ? "Edit Address" : "Add New Address"}</h2>

//       <form onSubmit={handleSubmit}>
//         <div className="mb-3">
//           <label className="form-label">Owner Name</label>
//           <input
//             type="text"
//             className="form-control"
//             value={data.owner_name}
//             onChange={(e) => setData("owner_name", e.target.value)}
//           />
//           {errors.owner_name && <div className="text-danger">{errors.owner_name}</div>}
//         </div>

//         <div className="mb-3">
//           <label className="form-label">Address</label>
//           <input
//             type="text"
//             className="form-control"
//             value={data.address}
//             onChange={(e) => setData("address", e.target.value)}
//           />
//           {errors.address && <div className="text-danger">{errors.address}</div>}
//         </div>

//         <div className="row">
//           <div className="col-md-6 mb-3">
//             <label className="form-label">City</label>
//             <input
//               type="text"
//               className="form-control"
//               value={data.city}
//               onChange={(e) => setData("city", e.target.value)}
//             />
//             {errors.city && <div className="text-danger">{errors.city}</div>}
//           </div>
//           <div className="col-md-6 mb-3">
//             <label className="form-label">State</label>
//             <input
//               type="text"
//               className="form-control"
//               value={data.state}
//               onChange={(e) => setData("state", e.target.value)}
//             />
//             {errors.state && <div className="text-danger">{errors.state}</div>}
//           </div>
//         </div>

//         <div className="row">
//           <div className="col-md-6 mb-3">
//             <label className="form-label">Zip Code</label>
//             <input
//               type="text"
//               className="form-control"
//               value={data.zip}
//               onChange={(e) => setData("zip", e.target.value)}
//             />
//             {errors.zip && <div className="text-danger">{errors.zip}</div>}
//           </div>
//           <div className="col-md-6 mb-3">
//             <label className="form-label">Phone</label>
//             <input
//               type="text"
//               className="form-control"
//               value={data.phone}
//               onChange={(e) => setData("phone", e.target.value)}
//             />
//             {errors.phone && <div className="text-danger">{errors.phone}</div>}
//           </div>
//         </div>

//         <div className="d-flex justify-content-between">
//           <Link href={route("checkout.address")} className="btn btn-secondary">
//             Cancel
//           </Link>
//           <button type="submit" className="btn btn-primary" disabled={processing}>
//             {data.id ? "Update Address" : "Save Address"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { useForm, Link, usePage, router } from "@inertiajs/react";
import StepProgress from "@/Components/public_site_components/StepProgress.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../../css/CartPage.css";
import { toast } from "react-toastify";
import upi from "../../../../public/img/upi.png";
import bajaj from "../../../../public/img/bajaj.png";
import snipmint from "../../../../public/img/snapmint.png";
import cards from "../../../../public/img/cards.png";
export default function AddAddress() {
  const { props } = usePage();
  const address = props.address || {};

  const { data, setData, post, processing, errors } = useForm({
    id: address.id || "",
    owner_name: address.owner_name || "",
    address: address.address || "",
    city: address.city || "",
    state: address.state || "",
    zip: address.zip || "",
    phone: address.phone || "",
  });

  // 🧭 Local cart for summary sidebar
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ✅ Form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    post(route("checkout.save-address"), {
      onSuccess: () => toast.success("Address saved successfully"),
      onError: () => toast.error("Failed to save address"),
    });
  };

  return (
    <div className="cart-page container-fluid bg-light py-4">
      <div className="container">
        <div className="row">
          {/* ---------- Left Side: Form Section ---------- */}
          <div className="col-lg-8">
            {/* Step Progress */}
            <div className="multisteep_sections mb-4">
              <StepProgress currentStep={2} />
            </div>

            <div className="card p-4 shadow-sm">
              <h4 className="mb-4 text-danger fw-bold">
                {data.id ? "Edit Address" : "Add New Address"}
              </h4>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Owner Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={data.owner_name}
                    onChange={(e) => setData("owner_name", e.target.value)}
                  />
                  {errors.owner_name && (
                    <div className="text-danger">{errors.owner_name}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    className="form-control"
                    value={data.address}
                    onChange={(e) => setData("address", e.target.value)}
                  />
                  {errors.address && (
                    <div className="text-danger">{errors.address}</div>
                  )}
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      className="form-control"
                      value={data.city}
                      onChange={(e) => setData("city", e.target.value)}
                    />
                    {errors.city && (
                      <div className="text-danger">{errors.city}</div>
                    )}
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">State</label>
                    <input
                      type="text"
                      className="form-control"
                      value={data.state}
                      onChange={(e) => setData("state", e.target.value)}
                    />
                    {errors.state && (
                      <div className="text-danger">{errors.state}</div>
                    )}
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Zip Code</label>
                    <input
                      type="text"
                      className="form-control"
                      value={data.zip}
                      onChange={(e) => setData("zip", e.target.value)}
                    />
                    {errors.zip && (
                      <div className="text-danger">{errors.zip}</div>
                    )}
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Phone</label>
                    <input
                      type="text"
                      className="form-control"
                      value={data.phone}
                      onChange={(e) => setData("phone", e.target.value)}
                    />
                    {errors.phone && (
                      <div className="text-danger">{errors.phone}</div>
                    )}
                  </div>
                </div>

                <div className="d-flex justify-content-between mt-4">
                  <Link
                    href={route("checkout.address")}
                    className="btn btn-outline-secondary"
                  >
                    ⬅ Back to Address
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-danger"
                    disabled={processing}
                  >
                    {data.id ? "Update Address" : "Save Address"}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* ---------- Right Side: Cart Summary ---------- */}
          <div className="col-lg-4">
            <div className="card p-3 shadow-sm">
              <h6 className="mb-3">Price Summary</h6>
              <p className="text-muted small">
                🚚 Standard Delivery by Fri, 16 Jun
              </p>

              <div className="mb-2">
                <label className="form-label">Discount Code</label>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    value="BOOKRIDE50"
                    readOnly
                  />
                  <span className="input-group-text text-success">✔</span>
                </div>
              </div>

              <div className="d-flex justify-content-between">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Total MRP</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between text-danger">
                <span>Shipping Charges</span>
                <span>₹5.00</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold">
                <span>You need to pay</span>
                <span>₹{(total + 5).toFixed(2)}</span>
              </div>

              <div className="text-center mt-3 small text-muted">
                <p>✔ Secure Payment • 🚚 Free Delivery • 🔄 30 Days Easy Returns</p>
                <div className="d-flex gap-2">
                                    <img src={cards} alt="card" className="pay-icon" />
                                    <img src={upi} alt="UPI" className="pay-icon" />
                                    <img src={bajaj} alt="Bajaj" className="pay-icon" />
                                    <img src={snipmint} alt="snipmint" className="pay-icon" />
                                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
