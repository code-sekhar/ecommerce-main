// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { FaBicycle, FaMapMarkerAlt, FaCreditCard } from "react-icons/fa";
// import "../../../css/StepProgress.css";
// export default function StepProgress() {
//     const [step, setStep] = useState(1);

//     const steps = [
//         { id: 1, label: "Cart", icon: <FaBicycle /> },
//         { id: 2, label: "Address", icon: <FaMapMarkerAlt /> },
//         { id: 3, label: "Payment", icon: <FaCreditCard /> },
//     ];

//     return (
//         <div className="container my-5">
//             <div className="d-flex justify-content-between align-items-center step-wrapper">
//                 {steps.map((item, index) => (
//                     <div key={item.id} className="text-center  position-relative">
//                         {/* Circle with icon */}
//                         <div
//               className={`step-circle ${
//                 currentStep === item.id
//                   ? "active"
//                   : currentStep > item.id
//                   ? "completed"
//                   : ""
//               }`}
//             >
//               {item.icon}
//             </div>

//                         {/* Label */}
//                         <p
//               className={`mt-2 ${
//                 currentStep === item.id
//                   ? "text-dark fw-bold"
//                   : "text-muted"
//               }`}
//             >
//               {item.label}
//             </p>

//                         {/* Line between steps */}
//                          {index < steps.length - 1 && (
//               <div
//                 className={`step-line ${
//                   currentStep > item.id ? "completed-line" : ""
//                 }`}
//               ></div>
//             )}
//                     </div>
//                     // <div key={item.id} className="text-center  position-relative">
//                     //     {/* Circle with icon */}
//                     //     {/* <div
//                     //         className={`step-circle ${
//                     //             step === item.id ? "active" : step > item.id ? "completed" : ""
//                     //         }`}
//                     //         onClick={() => setStep(item.id)}
//                     //     >
//                     //         {item.icon}
//                     //     </div> */}
//                     //     <div className={`step-circle ${
//                     //         currentStep === item.id
//                     //         ? "active"
//                     //         : currentStep > item.id
//                     //         ? "completed"
//                     //         : ""
//                     //     }`}
//                     //     >
//                     //     {item.icon}
//                     //     </div>

//                     //     {/* Label */}
//                     //     <p
//                     //         className={`mt-2 ${
//                     //             step === item.id ? "text-dark custom_darks_texts fw-bold" : "text-muted custom_label_txt"
//                     //         }`}
//                     //     >
//                     //         {item.label}
//                     //     </p>

//                     //     {/* Line between steps */}
//                     //     {index < steps.length - 1 && (
//                     //         <div
//                     //             className={`step-line ${
//                     //                 step > item.id ? "completed-line" : ""
//                     //             }`}
//                     //         ></div>
//                     //     )}
//                     // </div>
//                 ))}
//             </div>
//         </div>
//     );
// }


import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaBicycle, FaMapMarkerAlt, FaCreditCard } from "react-icons/fa";
import "../../../css/StepProgress.css";

export default function StepProgress({ currentStep = 1 }) {
  const steps = [
    { id: 1, label: "Cart", icon: <FaBicycle /> },
    { id: 2, label: "Address", icon: <FaMapMarkerAlt /> },
    { id: 3, label: "Payment", icon: <FaCreditCard /> },
  ];

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center step-wrapper">
        {steps.map((item, index) => (
          <div key={item.id} className="text-center position-relative ">
            {/* Circle with icon */}
            <div
              className={`step-circle ${
                currentStep === item.id
                  ? "active"
                  : currentStep > item.id
                  ? "completed"
                  : ""
              }`}
            >
              {item.icon}
            </div>

            {/* Label */}
            <p
              className={`mt-2 ${
                currentStep === item.id ? "text-dark fw-bold" : "text-muted"
              }`}
            >
              {item.label}
            </p>

            {/* Line between steps */}
            {index < steps.length - 1 && (
              <div
                className={`step-line ${
                  currentStep > item.id ? "completed-line" : ""
                }`}
              ></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}











// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { FaBicycle, FaMapMarkerAlt, FaCreditCard } from "react-icons/fa";
// import "../../../css/StepProgress.css";

// export default function StepProgress({ currentStep = 1 }) {
//   const steps = [
//     { id: 1, label: "Cart", icon: <FaBicycle /> },
//     { id: 2, label: "Address", icon: <FaMapMarkerAlt /> },
//     { id: 3, label: "Payment", icon: <FaCreditCard /> },
//   ];

//   return (
//     <div className="container my-5">
//       <div className="d-flex justify-content-between align-items-center step-wrapper position-relative">
//         {steps.map((item, index) => (
//           <div key={item.id} className="text-center position-relative flex-fill">
//             {/* Circle with icon */}
//             <div
//               className={`step-circle ${
//                 currentStep === item.id
//                   ? "active"
//                   : currentStep > item.id
//                   ? "completed"
//                   : ""
//               }`}
//             >
//               {item.icon}
//             </div>

//             {/* Label */}
//             <p
//               className={`mt-2 ${
//                 currentStep === item.id
//                   ? "text-dark fw-bold"
//                   : "text-muted"
//               }`}
//             >
//               {item.label}
//             </p>

//             {/* Line between steps */}
//             {index < steps.length - 1 && (
//               <div
//                 className={`step-line ${
//                   currentStep > item.id ? "completed-line" : ""
//                 }`}
//               ></div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
