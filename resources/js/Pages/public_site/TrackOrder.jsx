
// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../../../css/track_order.css";

// export default function TrackOrder() {
//   const orderSteps = [
//     { label: "Order Confirmed", date: "Wed, 11th Jan", active: true },
//     { label: "Shipped", date: "Wed, 11th Jan", active: false },
//     { label: "Out For Delivery", date: "Wed, 11th Jan", active: false },
//     { label: "Delivered", date: "Expected by, Mon 16th", active: false },
//   ];

//   const orderItems = [
//     {
//       image: "/img/macbook.png",
//       name: "MacBook Pro 14”",
//       details: ["Space Gray", "32GB", "1 TB"],
//       price: 2599.0,
//       qty: 1,
//     },
//     {
//       image: "/img/ipad.png",
//       name: 'iPad Pro 12.9"',
//       details: ["Space Gray", "32GB", "1 TB"],
//       price: 2599.0,
//       qty: 1,
//     },
//     {
//       image: "/img/airpods.png",
//       name: "AirPods Max",
//       details: ["Space Gray", "32GB", "1 TB"],
//       price: 2599.0,
//       qty: 1,
//     },
//   ];

//   return (
//     <div className="container py-5 track-order-page">
//       {/* ---- Progress Section ---- */}
//       <div className="progress-section mb-5">
//         <div className="progress-container position-relative">
//           {/* background line */}
//           <div className="progress-line"></div>

//           {orderSteps.map((step, index) => (
//             <div key={index} className="steep_points">
//               <h6
//                 className={`fw-semibold ${
//                   step.active ? "text-success" : "text-muted"
//                 }`}
//               >
//                 {step.label}
//               </h6>
//               <div
//                 className={`controll_steeper circle ${
//                   step.active ? "bg-success" : "bg-light border"
//                 }`}
//               ></div>
//               <p className="text-muted small mt-2">{step.date}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ---- Order Items ---- */}
//       <div className="order-items">
//         {orderItems.map((item, i) => (
//           <div key={i} className="d-flex align-items-center mb-4 order-item">
//             <img
//               src={item.image}
//               alt={item.name}
//               className="rounded me-3 order-img"
//             />
//             <div className="flex-grow-1">
//               <h6 className="fw-semibold mb-1">{item.name}</h6>
//               <p className="text-muted small mb-0">
//                 {item.details.join(" │ ")}
//               </p>
//             </div>
//             <div className="text-end">
//               <h6 className="fw-bold mb-0">${item.price.toFixed(2)}</h6>
//               <small className="text-muted">Qty: {item.qty}</small>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../../css/track_order.css";

import { usePage } from "@inertiajs/react";

export default function TrackOrder() {

    const { order } = usePage().props;


console.log("Order Data:", order);

if (!order) {
    return (
        <div className="container py-5">
            <h3>Order not found</h3>
        </div>
    );
}

    const steps = [
        "pending",
        "confirmed",
        "shipped",
        "out_for_delivery",
        "completed"
    ];

    const labels = {
        pending: "Pending",
        confirmed: "Order Confirmed",
        shipped: "Shipped",
        out_for_delivery: "Out For Delivery",
        completed: "Delivered",
    };
    console.log("Order Data:", order);

    const currentStep = steps.indexOf(order.status);

    return (

        <div className="container py-5 track-order-page">

            <h4 className="mb-4">
                Order ID: {order.order_code}
            </h4>

            {/* Progress */}

            <div className="progress-section mb-5">

                <div className="progress-container position-relative">

                    <div className="progress-line"></div>

                    {steps.map((step, index) => (

                        <div
                            key={step}
                            className="steep_points"
                        >

                            <h6
                                className={`fw-semibold ${
                                    index <= currentStep
                                        ? "text-success"
                                        : "text-muted"
                                }`}
                            >
                                {labels[step]}
                            </h6>

                            <div
                                className={`controll_steeper circle ${
                                    index <= currentStep
                                        ? "bg-success"
                                        : "bg-light border"
                                }`}
                            ></div>

                        </div>

                    ))}

                </div>

            </div>

            {/* Products */}

            <div className="order-items">

                {order.items.map((item) => (

                    <div
                        key={item.id}
                        className="d-flex align-items-center mb-4 order-item"
                    >

                        <img
                            src={
                                item.product?.images?.length > 0
                                    ? `/storage/${item.product.images[0]}`
                                    : "/img/default.png"
                            }
                            alt={item.product?.name}
                            className="rounded me-3 order-img"
                        />

                        <div className="flex-grow-1">

                            <h6 className="fw-semibold mb-1">
                                {item.product?.name}
                            </h6>

                            <p className="text-muted small mb-0">
                                {item.product?.category?.name}
                            </p>

                        </div>

                        <div className="text-end">

                            <h6 className="fw-bold mb-0">
                                ₹ {item.price}
                            </h6>

                            <small className="text-muted">
                                Qty: {item.quantity}
                            </small>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}
