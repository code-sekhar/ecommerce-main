// import React, { useState } from "react";
// import { Inertia } from "@inertiajs/inertia";
// import { usePage } from "@inertiajs/react";
// import D1 from "../../../../public/img/d1.png";
// import D2 from "../../../../public/img/d2.png";
// import D3 from "../../../../public/img/d3.png";
// import D4 from "../../../../public/img/d4.png";
// import '../../../css/product_details.css';

// export default function ProductDetails({ product }) {
//     const { product } = usePage().props;

//     const [selectedImage, setSelectedImage] = useState(product.images[0]);
//     const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
//     const [quantity, setQuantity] = useState(1);

//     const addToCart = () => {
//         Inertia.post("/cart", {
//             product_id: product.id,
//             size: selectedSize,
//             quantity,
//         });
//     };

//     return (
//         <div className="container mx-auto py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
//             {/* Left Side - Images */}
//             <div className="flex gap-4">
//                 {/* Thumbnails */}
//                 <div className="flex flex-col gap-2">
//                     {product.images.map((img, idx) => (
//                         <img
//                             key={idx}
//                             src={img}
//                             alt="thumbnail"
//                             className={`w-16 h-16 object-cover border rounded cursor-pointer ${
//                                 selectedImage === img ? "border-red-500" : "border-gray-300"
//                             }`}
//                             onClick={() => setSelectedImage(img)}
//                         />
//                     ))}
//                 </div>

//                 {/* Main Image */}
//                 <div className="flex-1">
//                     <img
//                         src={selectedImage}
//                         alt={product.name}
//                         className="w-full object-cover rounded"
//                     />
//                 </div>
//             </div>

//             {/* Right Side - Details */}
//             <div>
//                 <h1 className="text-2xl font-bold">{product.name}</h1>
//                 <p className="text-gray-600 mt-2">{product.description}</p>

//                 {/* Ratings */}
//                 <div className="flex items-center mt-2">
//                     <span className="text-yellow-500">⭐ {product.rating}</span>
//                     <span className="ml-2 text-gray-500">({product.reviews} reviews)</span>
//                 </div>

//                 {/* Sizes */}
//                 <div className="mt-4">
//                     <h3 className="font-semibold mb-2">Size</h3>
//                     <div className="flex gap-2">
//                         {product.sizes.map((size) => (
//                             <button
//                                 key={size}
//                                 onClick={() => setSelectedSize(size)}
//                                 className={`px-4 py-2 border rounded ${
//                                     selectedSize === size
//                                         ? "bg-red-500 text-white"
//                                         : "bg-white text-gray-700"
//                                 }`}
//                             >
//                                 {size}
//                             </button>
//                         ))}
//                     </div>
//                 </div>

//                 {/* Quantity */}
//                 <div className="mt-4 flex items-center gap-4">
//                     <button
//                         className="px-3 py-1 border"
//                         onClick={() => setQuantity((q) => Math.max(1, q - 1))}
//                     >
//                         -
//                     </button>
//                     <span>{quantity}</span>
//                     <button
//                         className="px-3 py-1 border"
//                         onClick={() => setQuantity((q) => q + 1)}
//                     >
//                         +
//                     </button>
//                 </div>

//                 {/* Price */}
//                 <div className="mt-4 text-2xl font-bold text-red-600">
//                     ₹ {product.price.toLocaleString()}
//                 </div>

//                 {/* Buttons */}
//                 <div className="mt-6 flex gap-4">
//                     <button
//                         onClick={addToCart}
//                         className="flex-1 bg-gray-200 py-3 rounded font-semibold add_to_card_buttons"
//                     >
//                         <span>
//                             <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20"
//                                    fill="none">
//                               <g clipPath="url(#clip0_118_776)">
//                                 <path
//                                     d="M1.0835 0.833313H4.41683L6.65016 11.9916C6.72637 12.3753 6.93509 12.7199 7.23978 12.9652C7.54448 13.2105 7.92574 13.3408 8.31683 13.3333H16.4168C16.8079 13.3408 17.1892 13.2105 17.4939 12.9652C17.7986 12.7199 18.0073 12.3753 18.0835 11.9916L19.4168 4.99998H5.25016M8.5835 17.5C8.5835 17.9602 8.2104 18.3333 7.75016 18.3333C7.28992 18.3333 6.91683 17.9602 6.91683 17.5C6.91683 17.0397 7.28992 16.6666 7.75016 16.6666C8.2104 16.6666 8.5835 17.0397 8.5835 17.5ZM17.7502 17.5C17.7502 17.9602 17.3771 18.3333 16.9168 18.3333C16.4566 18.3333 16.0835 17.9602 16.0835 17.5C16.0835 17.0397 16.4566 16.6666 16.9168 16.6666C17.3771 16.6666 17.7502 17.0397 17.7502 17.5Z"
//                                     stroke="#667085" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
//                               </g>
//                               <defs>
//                                 <clipPath id="clip0_118_776">
//                                   <rect width="20" height="20" fill="white" transform="translate(0.25)"/>
//                                 </clipPath>
//                               </defs>
//                             </svg>
//                         </span>Add to cart
//                     </button>
//                     <button
//                         className="flex-1 bg-red-500 text-white py-3 rounded font-semibold quick_buynow_buttons"
//                     >
//                         <span>
//                             <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20"
//                                  fill="none">
//                               <path
//                                   d="M5.32492 11.0667H7.89992V17.0667C7.89992 18.4667 8.65826 18.75 9.58326 17.7L15.8916 10.5333C16.6666 9.65835 16.3416 8.93335 15.1666 8.93335H12.5916V2.93335C12.5916 1.53335 11.8333 1.25002 10.9083 2.30002L4.59992 9.46668C3.83326 10.35 4.15826 11.0667 5.32492 11.0667Z"
//                                   stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
//                             </svg>
//                         </span>
//                         Quick buy
//                     </button>
//                 </div>

//                 {/* Features */}
//                 <div className="mt-8 grid grid-cols-4 gap-4 text-center ">
//                     <div className="type_condition">
//                         <span className="pd_icon">
//                             <img src={D1} alt=""/>
//                         </span>
//                         <h4>
//                             7 Days<br/>Returnable
//                         </h4>
//                     </div>
//                     <div className="type_condition">
//                         <span className="pd_icon">
//                             <img src={D2} alt=""/>
//                         </span>
//                         <h4>
//                             Genuine<br/>products
//                         </h4>
//                     </div>
//                     <div className="type_condition">
//                         <span className="pd_icon">
//                             <img src={D3} alt=""/>
//                         </span>
//                         <h4>
//                             Price Match<br/>Guarantee
//                         </h4>
//                     </div>
//                     <div className="type_condition">
//                         <span className="pd_icon">
//                             <img src={D4} alt=""/>
//                         </span>
//                         <h4>
//                             EMI<br/>Available
//                         </h4>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { Inertia } from "@inertiajs/inertia";
import { usePage, Head, Link } from "@inertiajs/react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../../css/product_details.css";

// Local images
import D1 from "../../../../public/img/d1.png";
import D2 from "../../../../public/img/d2.png";
import D3 from "../../../../public/img/d3.png";
import D4 from "../../../../public/img/d4.png";
import bajaj from "../../../../public/img/bajaj.png";
import snapmint from "../../../../public/img/snapmint.png";
import placeholder from "../../../../public/img/d1.png";
import ct1 from "../../../../public/img/cat-1.png";
import ct2 from "../../../../public/img/cat-2.png";
import { toast } from "react-toastify";
export default function ProductDetails() {
  const { product, relatedProducts } = usePage().props;


  //const [selectedImage, setSelectedImage] = useState(product.images_gallery[0] || "");

  const [selectedImage, setSelectedImage] = useState(
    product.images_gallery?.length
        ? product.images_gallery[0]
        : null
);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("specs");

//   const addToCart = () => {
//     if (!selectedSize) {
//       alert("Please select a size.");
//       return;
//     }

//     Inertia.post(
//       "/cart",
//       {
//         product_id: product.id,
//         size: selectedSize,
//         quantity,
//       },
//       {
//         onSuccess: () => alert("Added to cart!"),
//       }
//     );
//   };
    const addToCart = () => {
  if (!selectedSize) {
    toast.error("Please select a size first!");
    return;
  }

  //  LocalStorage Cart Save Logic
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(
    (item) => item.id === product.id && item.size === selectedSize
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id || Date.now(),
      name: product.name,
      price: product.price,
      image: selectedImage,
      size: selectedSize,
      quantity: quantity,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  //  Trigger cart update event (for header sync)
  window.dispatchEvent(new Event("cartUpdated"));

  //  Toast message
  toast.success(`${product.name} added to cart!`);
};

const [visibleReviews, setVisibleReviews] = useState(3);

const reviews = [
  {
    id: 1,
    name: "Steve Gary",
    rating: 5,
    text: "Very comfortable and lightweight jacket! Perfect fit for women riders.",
    date: "02 Sep 2025",
  },
  {
    id: 2,
    name: "Maya Khan",
    rating: 4,
    text: "Great ventilation and perfect for long rides. Absolutely love the color.",
    date: "12 Aug 2025",
  },
  {
    id: 3,
    name: "Danny King",
    rating: 4,
    text: "Good quality and stylish design. Would definitely recommend it.",
    date: "01 Jul 2025",
  },
  {
    id: 4,
    name: "Alex Roy",
    rating: 5,
    text: "Excellent quality and premium finishing.",
    date: "11 Jun 2025",
  },
];

const ratingData = {
  Excellent: reviews.filter((r) => r.rating === 5).length,
  Good: reviews.filter((r) => r.rating === 4).length,
  Average: reviews.filter((r) => r.rating === 3).length,
  Poor: reviews.filter((r) => r.rating <= 2).length,
};

const totalReviews = reviews.length;

const averageRating = (
  reviews.reduce((acc, item) => acc + item.rating, 0) / totalReviews
).toFixed(1);

const getPercentage = (count) => {
  return `${(count / totalReviews) * 100}%`;
};
const hasSizeChart =
    product.size_chart &&
    Array.isArray(product.size_chart.columns) &&
    Array.isArray(product.size_chart.rows) &&
    product.size_chart.columns.length > 0 &&
    product.size_chart.rows.length > 0;
  return (
       console.log(product.size_chart),
    <div className="product-container container py-5">
      <Head title={product.name} />

      {/* ---------- Top Section ---------- */}
      <div className="row g-5">
        {/* Left - Images */}
       <div className="col-md-6 d-flex">

    <div className="me-3 thumb-list d-flex flex-column gap-2">

        {(product.images_gallery?.length ? product.images_gallery : [null]).map((img, idx) => (

            <img
                key={idx}
                src={img ? `/storage/${img}` : "/img/default.png"}
                alt={product.name}
                className="img-thumbnail thumb active"
                onClick={() => setSelectedImage(img)}
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/img/default.png";
                }}
            />

        ))}

    </div>

    <span>
        <div className="flex-grow-1 main-image border rounded p-2">

            <img
                src={
                    selectedImage
                        ? `/storage/${selectedImage}`
                        : "/img/default.png"
                }
                alt={product.name}
                className="img-fluid w-100"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/img/default.png";
                }}
            />

        </div>
    </span>

</div>

        {/* Right - Product Details */}
        <div className="col-md-6">
          <h2 className="fw-bold">{product.name}</h2>
          <p className="text-muted">{product.description}</p>

          {product.rating && (
            <div className="d-flex align-items-center mb-3">
              <span className="text-warning fw-semibold fs-5">
                 {product.rating}
              </span>
              <span className="text-muted ms-2">
                ({product.reviews} reviews)
              </span>
            </div>
          )}

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <div className="mb-4">
              <h6 className="fw-semibold">Size</h6>
              <div className="d-flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`btn size-btn ${
                      selectedSize === s
                        ? "btn-dark text-white"
                        : "btn-outline-dark"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Price */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="quantity-controls d-flex align-items-center">
              <button
                className="btn btn-outline-secondary"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <span className="px-3 fs-5">{quantity}</span>
              <button
                className="btn btn-outline-secondary"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            <h3 className="text-danger fw-bold mb-0">
              ₹ {product.price?.toLocaleString()}
            </h3>
          </div>

          {/* EMI */}
          <div className="d-flex gap-3 mb-4">
            <div className="_emi_card">
              <img src={bajaj} alt="bajaj" />
            </div>
            <div className="_emi_card">
              <img src={snapmint} alt="snapmint" />
            </div>
          </div>

          {/* Buttons */}
          <div className="d-flex gap-3 mb-5">
            <button
              onClick={addToCart}
              className="btn btn-outline-dark flex-fill py-2 fw-semibold"
            >
              Add to cart
            </button>
            <div></div>
            {/* <button className="btn btn-danger flex-fill py-2 fw-semibold">
              Quick Buy
            </button> */}
          </div>

          {/* Product Highlights */}
          <div className="row text-center g-3">
            <div className="col-6 col-md-3 text-center  d-flex flex-column">
              <img src={D1} alt="feature" className="mb-2 ftc-icon " />
              <p className="small mb-0">
                7 Days
                <br />
                Returnable
              </p>
            </div>
            <div className="col-6 col-md-3 text-center  d-flex flex-column">
              <img src={D2} alt="feature" className="mb-2  ftc-icon" />
              <p className="small mb-0">
                Genuine
                <br />
                Products
              </p>
            </div>
            <div className="col-6 col-md-3 text-center  d-flex flex-column">
              <img src={D3} alt="feature" className="mb-2 ftc-icon" />
              <p className="small mb-0">
                Price Match
                <br />
                Guarantee
              </p>
            </div>
            <div className="col-6 col-md-3 d-flex flex-column">
              <img src={D4} alt="feature" className="mb-2 ftc-icon" />
              <p className="small mb-0">
                EMI
                <br />
                Available
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Size Chart + Tabs ---------- */}
      <div className="sizechart-section mt-5 p-4 border rounded bg-white">
        <h5 className="fw-bold mb-3">Size Chart:</h5>
        {hasSizeChart && (
    <div className="sizechart-section mt-5 p-4 border rounded bg-white">

        <h5 className="fw-bold mb-3">
            Size Chart
        </h5>

        <table className="table table-bordered text-center align-middle">

            <thead className="table-light">
                <tr>
                    <th>Label</th>

                    {product.size_chart.columns.map((col, i) => (
                        <th key={i}>{col}</th>
                    ))}

                </tr>
            </thead>

            <tbody>

                {product.size_chart.rows.map((row, i) => (

                    <tr key={i}>

                        <td className="fw-semibold">
                            {row.label}
                        </td>

                        {row.values.map((value, j) => (
                            <td key={j}>{value}</td>
                        ))}

                    </tr>

                ))}

            </tbody>

        </table>

    </div>
)}

        {/* {product.size_chart && (

            <table className="table table-bordered text-center align-middle">
                <thead className="table-light">
                    <tr>
                        <th>Label</th>
                        {product.size_chart.columns.map((col, i) => (
                            <th key={i}>{col}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {product.size_chart.rows.map((row, i) => (
                        <tr key={i}>
                            <td className="fw-semibold">{row.label}</td>

                            {row.values.map((val, j) => (
                                <td key={j}>{val}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
    )} */}
        {/* Tabs { "components", "geometry"}*/}
        <ul className="nav nav-tabs mb-3">
          {["specs",].map((t) => (
            <li className="nav-item" key={t}>
              <button
                className={`nav-link ${activeTab === t ? "active" : ""}`}
                onClick={() => setActiveTab(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            </li>
          ))}
        </ul>

        {activeTab === "specs" && (
          <div className="tab-content p-3">
            <h6 className="fw-bold">Product Description:</h6>
            <p>
              The Third iteration of the Asmi Ladies' Jacket boasts a more tailored profile
              with strategically-positioned Level 2 protector inserts to maintain fit and flexibility.
            </p>
          </div>
        )}




        {/* ---------- Features Section ---------- */}
      {/* <div className="features-section mt-5 text-center">
        <h4 className="fw-bold mb-4 text-start">Features</h4>
        <img
          src={ct1}
          alt="model"
          className="img-fluid rounded shadow-sm mb-3"
        />
        <img
          src={ct2}
          alt="closeup"
          className="img-fluid rounded shadow-sm"
        />
      </div> */}

      {/* ---------- Reviews Section ---------- */}
      {/* ---------- Reviews Section ---------- */}

        <div className="review-section mt-5 bg-light p-4 rounded-3">
        <h4 className="fw-bold mb-4">Reviews</h4>

        <div className="row align-items-center mb-5">
            <div className="col-md-3 text-center mb-4 mb-md-0">
            <h1 className="display-4 fw-bold text-warning mb-1">
                {averageRating}
            </h1>

            <div className="d-flex justify-content-center mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                    key={star}
                    size={18}
                    className={`me-1 ${
                    star <= Math.round(averageRating)
                        ? "text-warning"
                        : "text-secondary"
                    }`}
                />
                ))}
            </div>

            <p className="text-muted mb-0">
                {totalReviews} Reviews
            </p>
            </div>

            <div className="col-md-9">
            {Object.entries(ratingData).map(([label, count], index) => (
                <div
                key={index}
                className="d-flex align-items-center mb-3"
                >
                <span
                    className="small fw-medium me-3"
                    style={{ width: "80px" }}
                >
                    {label}
                </span>

                <div
                    className="progress flex-grow-1"
                    style={{
                    height: "7px",
                    backgroundColor: "#e5e5e5",
                    }}
                >
                    <div
                    className="progress-bar bg-warning"
                    style={{
                        width: getPercentage(count),
                    }}
                    />
                </div>

                <span className="ms-3 small text-muted">
                    {count}
                </span>
                </div>
            ))}
            </div>
        </div>

        {/* Review List */}
        <div className="review-list">
            {reviews.slice(0, visibleReviews).map((review) => (
            <div
                key={review.id}
                className="bg-white rounded-3 shadow-sm p-3 p-md-4 mb-3 border"
            >
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                <div>
                    <h6 className="fw-bold mb-1">
                    {review.name}
                    </h6>

                    <div className="d-flex mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                        key={star}
                        size={14}
                        className={`me-1 ${
                            star <= review.rating
                            ? "text-warning"
                            : "text-secondary"
                        }`}
                        />
                    ))}
                    </div>
                </div>

                <small className="text-muted">
                    {review.date}
                </small>
                </div>

                <p className="text-muted mb-0">
                {review.text}
                </p>
            </div>
            ))}

            {visibleReviews < reviews.length && (
            <div className="text-center mt-4">
                <button
                className="btn btn-outline-dark px-4"
                onClick={() =>
                    setVisibleReviews((prev) => prev + 2)
                }
                >
                Load More
                </button>
            </div>
            )}
        </div>
        </div>
      </div>



      {/* ---------- Related Products ---------- */}
      {/* {relatedProducts?.length > 0 && (
        <div className="related-section mt-5">
          <h4 className="fw-bold mb-3">Related Products</h4>
          <div className="row g-4">
            {relatedProducts.map((rp) => (
              <div className="col-6 col-md-3" key={rp.id}>
                <Link
                  href={`/products/${rp.id}`}
                  className="card border-0 shadow-sm h-100 product-card text-decoration-none text-dark"
                >
                  <img
                    src={rp.images[0] || placeholder}
                    className="card-img-top"
                    alt={rp.name}
                  />
                  <div className="card-body text-center">
                    <h6 className="card-title">{rp.name}</h6>
                    <p className="text-danger fw-semibold mb-0">
                      ₹ {rp.price.toLocaleString()}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )} */}
    </div>
  );
}


// import React, { useState } from "react";
// import { Inertia } from "@inertiajs/inertia";
// import { usePage, Head, Link } from "@inertiajs/react";
// import D1 from "../../../../public/img/d1.png";
// import D2 from "../../../../public/img/d2.png";
// import D3 from "../../../../public/img/d3.png";
// import D4 from "../../../../public/img/d4.png";
// import '../../../css/product_details.css';
// import bajaj from "../../../../public/img/bajaj.png";
// import snapmint from "../../../../public/img/snapmint.png";
// export default function ProductDetails() {
//     const { product, relatedProducts } = usePage().props;
//   // console.log(product);
//     const [selectedImage, setSelectedImage] = useState(product.images_gallery[0] || '');
//     const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
//     const [quantity, setQuantity] = useState(1);

//     const addToCart = () => {
//         if (!selectedSize) {
//             alert("Please select a size.");
//             return;
//         }

//         Inertia.post("/cart", {
//             product_id: product.id,
//             size: selectedSize,
//             quantity,
//         }, {
//             onSuccess: () => alert("Added to cart!")
//         });
//     };

//     return (
//         <div className="container mx-auto py-8">
//             <Head title={product.name} />

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                 {/* Left Side - Images */}
//                 <div className="flex gap-4">
//                     <div className="flex flex-col gap-2">
//                         {product.images_gallery.map((img, idx) => (
//                             console.log(img) ||
//                             <img
//                                 key={idx}
//                                 src={`/storage/${img}`}
//                                 alt={`Thumbnail ${idx}`}
//                                 className={`w-16 h-16 object-cover border rounded cursor-pointer ${selectedImage === img ? "border-red-500" : "border-gray-300"}`}
//                                 onClick={() => setSelectedImage(img)}
//                             />
//                         ))}
//                     </div>
//                     <div className="flex-1 ">
//                         <div className="hero_card">
//                             {selectedImage && (
//                                 <img
//                                     src={`/storage/${selectedImage}`}
//                                     alt={product.name}
//                                     className="w-full object-cover rounded"
//                                 />
//                             )}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Right Side - Details */}
//                 <div>
//                     <h1 className="text-3xl font-bold">{product.name}</h1>
//                     <p className="text-gray-600 mt-2">{product.description}</p>

//                     {/* Ratings */}
//                     {product.rating && (
//                         <div className="flex items-center mt-2">
//                             <span className="text-yellow-500">⭐ {product.rating}</span>
//                             <span className="ml-2 text-gray-500">({product.reviews} reviews)</span>
//                         </div>
//                     )}

//                     {/* Sizes */}
//                     {product.sizes.length > 0 && (
//                         <div className="mt-4">
//                             <h3 className="font-semibold mb-2">Size</h3>
//                             <div className="flex gap-2">
//                                 {product.sizes.map((size) => (
//                                     <button
//                                         key={size}
//                                         onClick={() => setSelectedSize(size)}
//                                         className={`px-4 py-2 border rounded ${selectedSize === size ? "bg-red-500 text-white" : "bg-white text-gray-700"}`}
//                                     >
//                                         {size}
//                                     </button>
//                                 ))}
//                             </div>
//                         </div>
//                     )}

//                     <div className="d-flex gap-4 ">
//                         <div className="columns">
//                             {/* Quantity */}
//                             <div className="mt-4 flex items-center gap-4">
//                                 <button className="px-3 py-1 border" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
//                                 <span>{quantity}</span>
//                                 <button className="px-3 py-1 border" onClick={() => setQuantity(q => q + 1)}>+</button>
//                             </div>

//                             {/* Price */}
//                             <div className="mt-4 text-2xl font-bold text-red-600">
//                                 ₹ {product.price?.toLocaleString()}
//                             </div>
//                         </div>
//                         {/* Emi section */}
//                         <div className="columns">
//                             <div className="d-flex gap-3">
//                                 <a href="" className="_emi_card">
//                                     <div className="_emi_card_content">
//                                         <img src={bajaj} alt="" srcset="" />
//                                     </div>
//                                 </a>
//                                 <a href="" className="_emi_card">
//                                     <div className="_emi_card_content">
//                                         <img src={snapmint} alt="" srcset="" />
//                                     </div>
//                                 </a>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Buttons */}
//                     <div className="mt-6 flex gap-4">
//                         <button onClick={addToCart} className="flex-1 bg-gray-200 py-3 rounded font-semibold add_to_cart_buttons">
//                             Add to cart
//                         </button>
//                         <button className="flex-1 bg-red-500 text-white py-3 rounded font-semibold quick_buynow_buttons">
//                             Quick buy
//                         </button>
//                     </div>

//                     {/* Features */}
//                     <div className="mt-8 grid grid-cols-4 gap-4 text-center">
//                         <div className="type_condition">
//                             <span className="pd_icon"><img src={D1} alt=""/></span>
//                             <h4>7 Days<br/>Returnable</h4>
//                         </div>
//                         <div className="type_condition">
//                             <span className="pd_icon"><img src={D2} alt=""/></span>
//                             <h4>Genuine<br/>Products</h4>
//                         </div>
//                         <div className="type_condition">
//                             <span className="pd_icon"><img src={D3} alt=""/></span>
//                             <h4>Price Match<br/>Guarantee</h4>
//                         </div>
//                         <div className="type_condition">
//                             <span className="pd_icon"><img src={D4} alt=""/></span>
//                             <h4>EMI<br/>Available</h4>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Related Products */}
//             {relatedProducts.length > 0 && (
//                 <div className="mt-12">
//                     <h2 className="text-2xl font-bold mb-4">Related Products</h2>
//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//                         {relatedProducts.map((rp) => (
//                             <Link key={rp.id} href={`/products/${rp.id}`} className="border rounded p-2 hover:shadow">
//                                 <img src={rp.images[0] || ''} alt={rp.name} className="w-full h-32 object-cover mb-2"/>
//                                 <h3 className="font-semibold">{rp.name}</h3>
//                                 <p className="text-red-600">₹ {rp.price.toLocaleString()}</p>
//                             </Link>
//                         ))}
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }


// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../../../css/product_details.css";

// import D1 from "../../../../public/img/d1.png";
// import D2 from "../../../../public/img/d2.png";
// import D3 from "../../../../public/img/d3.png";
// import D4 from "../../../../public/img/d4.png";

// import bajaj from "../../../../public/img/bajaj.png";
// import snapmint from "../../../../public/img/snapmint.png";
// import placeholder from "../../../../public/img/d1.png";
// import ct1 from "../../../../public/img/cat-1.png";
// import ct2 from "../../../../public/img/cat-2.png";
// export default function ProductDetails() {
//   const product = {
//     name: "Solace Asmi Ladies Jacket V3 Black Neon",
//     description:
//       "The Asmi Ladies Jacket is a premium touring jacket with a mix of strategically positioned Level 2 protectors and an ergonomically designed fit for women riders.",
//     price: 7950,
//     rating: 4.8,
//     reviews: 25,
//     images_gallery: [
//       "../../../../public/img/d1.png",
//       "../../../../public/img/d1.png",
//       "../../../../public/img/d1.png",
//       "../../../../public/img/d1.png",
//     ],
//     sizes: ["S", "M", "L", "XL", "2XL"],
//   };

//   const [selectedImage, setSelectedImage] = useState(product.images_gallery[0]);
//   const [selectedSize, setSelectedSize] = useState("");
//   const [quantity, setQuantity] = useState(1);
//   const [activeTab, setActiveTab] = useState("specs");

//   const addToCart = () => {
//     if (!selectedSize) {
//       alert("Please select a size first.");
//       return;
//     }
//     alert(`${product.name} added to cart!`);
//   };

//   return (
//     <div className="product-container container py-5">
//       {/* Top Section */}
//       <div className="row g-5">
//         {/* Left - Images */}
//         <div className="col-md-6 d-flex">
//           <div className="me-3 thumb-list d-flex flex-column gap-2">
//             {product.images_gallery.map((img, i) => (
//               <img
//                 key={i}
//                 src={img}
//                 alt={`thumb-${i}`}
//                 className={`img-thumbnail thumb ${
//                   selectedImage === img ? "active" : ""
//                 }`}
//                 onClick={() => setSelectedImage(img)}
//               />
//             ))}
//           </div>
//           <div className="flex-grow-1 main-image border rounded p-2">
//             <img
//               src={selectedImage || placeholder}
//               alt={product.name}
//               className="img-fluid w-100"
//             />
//           </div>
//         </div>

//         {/* Right - Details */}
//         <div className="col-md-6">
//           <h2 className="fw-bold">{product.name}</h2>
//           <p className="text-muted">{product.description}</p>

//           {/* Rating */}
//           <div className="d-flex align-items-center mb-3">
//             <span className="text-warning fw-semibold fs-5">
//               ⭐ {product.rating}
//             </span>
//             <span className="text-muted ms-2">({product.reviews} reviews)</span>
//           </div>

//           {/* Sizes */}
//           <div className="mb-4">
//             <h6 className="fw-semibold">Size</h6>
//             <div className="d-flex flex-wrap gap-2">
//               {product.sizes.map((s) => (
//                 <button
//                   key={s}
//                   onClick={() => setSelectedSize(s)}
//                   className={`btn size-btn ${
//                     selectedSize === s ? "btn-dark text-white" : "btn-outline-dark"
//                   }`}
//                 >
//                   {s}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Quantity + Price */}
//           <div className="d-flex justify-content-between align-items-center mb-4">
//             <div className="quantity-controls d-flex align-items-center">
//               <button
//                 className="btn btn-outline-secondary"
//                 onClick={() => setQuantity(Math.max(1, quantity - 1))}
//               >
//                 -
//               </button>
//               <span className="px-3 fs-5">{quantity}</span>
//               <button
//                 className="btn btn-outline-secondary"
//                 onClick={() => setQuantity(quantity + 1)}
//               >
//                 +
//               </button>
//             </div>
//             <h3 className="text-danger fw-bold mb-0">
//               ₹ {product.price.toLocaleString()}
//             </h3>
//           </div>

//           {/* EMI Logos */}
//           <div className="d-flex gap-3 mb-4">
//             <div className="_emi_card">
//               <img src={bajaj} alt="bajaj" />
//             </div>
//             <div className="_emi_card">
//               <img src={snapmint} alt="snapmint" />
//             </div>
//           </div>

//           {/* Buttons */}
//           <div className="d-flex gap-3 mb-5">
//             <button
//               onClick={addToCart}
//               className="btn btn-outline-dark flex-fill py-2 fw-semibold"
//             >
//               Add to cart
//             </button>
//             <button className="btn btn-danger flex-fill py-2 fw-semibold">
//               Quick Buy
//             </button>
//           </div>

//           {/* Features */}
//           <div className="row text-center g-3">
//             <div className="col-6 col-md-3">
//               <img src={D1} alt="feature" className="mb-2" />
//               <p className="small mb-0">7 Days<br />Returnable</p>
//             </div>
//             <div className="col-6 col-md-3">
//               <img src={D2} alt="feature" className="mb-2" />
//               <p className="small mb-0">Genuine<br />Products</p>
//             </div>
//             <div className="col-6 col-md-3">
//               <img src={D3} alt="feature" className="mb-2" />
//               <p className="small mb-0">Price Match<br />Guarantee</p>
//             </div>
//             <div className="col-6 col-md-3">
//               <img src={D4} alt="feature" className="mb-2" />
//               <p className="small mb-0">EMI<br />Available</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ---------------- Size Chart + Tabs + Description ---------------- */}
//       <div className="sizechart-section mt-5 p-4 border rounded bg-white">
//         <h5 className="fw-bold mb-3">Size Chart:</h5>
//         <table className="table table-bordered text-center align-middle">
//           <thead className="table-light">
//             <tr>
//               <th>SIZE</th>
//               <th>CHEST</th>
//               <th>SLEEVE LENGTH</th>
//               <th>SHOULDER</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td>S</td>
//               <td>34IN</td>
//               <td>21IN</td>
//               <td>15IN</td>
//             </tr>
//             <tr>
//               <td>M</td>
//               <td>36IN</td>
//               <td>22IN</td>
//               <td>15.5IN</td>
//             </tr>
//             <tr>
//               <td>L</td>
//               <td>38IN</td>
//               <td>23IN</td>
//               <td>16IN</td>
//             </tr>
//             <tr>
//               <td>XL</td>
//               <td>40IN</td>
//               <td>24IN</td>
//               <td>16.5IN</td>
//             </tr>
//             <tr>
//               <td>2XL</td>
//               <td>42IN</td>
//               <td>25IN</td>
//               <td>17IN</td>
//             </tr>
//           </tbody>
//         </table>

//         {/* Tabs */}
//         <ul className="nav nav-tabs mb-3">
//           <li className="nav-item">
//             <button
//               className={`nav-link ${activeTab === "specs" ? "active" : ""}`}
//               onClick={() => setActiveTab("specs")}
//             >
//               Specification
//             </button>
//           </li>
//           <li className="nav-item">
//             <button
//               className={`nav-link ${activeTab === "components" ? "active" : ""}`}
//               onClick={() => setActiveTab("components")}
//             >
//               Components
//             </button>
//           </li>
//           <li className="nav-item">
//             <button
//               className={`nav-link ${activeTab === "geometry" ? "active" : ""}`}
//               onClick={() => setActiveTab("geometry")}
//             >
//               Geometry
//             </button>
//           </li>
//         </ul>

//         {/* Tab Content */}
//         {activeTab === "specs" && (
//           <div className="tab-content p-3">
//             <h6 className="fw-bold">Product Description:</h6>
//             <p>
//               The Third iteration of the Asmi Ladies' Jacket boasts a more tailored profile
//               with strategically-positioned Level 2 protector inserts to maintain fit and flexibility.
//             </p>

//             <h6 className="fw-bold mt-3">Features:</h6>
//             <ul>
//               <li>Optimized women’s fit from a durable 700D poly-fabric and mesh.</li>
//               <li>Extended mesh panels on torso and arms.</li>
//               <li>Accordion stretch panels for better movement.</li>
//               <li>Full mesh lining for all-weather breathability.</li>
//             </ul>

//             <h6 className="fw-bold mt-3">Impact Safety:</h6>
//             <ul>
//               <li>CE Level 2 Shoulder, Elbow, and Back Protectors from Safe-Tech (Italian).</li>
//               <li>Certified to EN1621-1 & EN1621-2 standards.</li>
//               <li>Model numbers: 355-0027 (Elbow), 434-0029 (Shoulder), 851-0027 (Back).</li>
//             </ul>

//             <h6 className="fw-bold mt-3">Cargo And Fit:</h6>
//             <ul>
//               <li>NightViz reflective materials for improved low-light visibility.</li>
//               <li>Adjustable Velcro waist & cuff straps for snug fit.</li>
//               <li>High-quality YKK zippers throughout.</li>
//               <li>1 internal waterproof pocket.</li>
//             </ul>

//             <h6 className="fw-bold mt-3">About Solace:</h6>
//             <p>
//               Solace is a brand established in 2014 with the goal of making premium motorcycle gear
//               accessible to every rider. The further you ride, the better life gets — adventure never stops!
//             </p>
//           </div>
//         )}




//  {/* ---------- Features Section ---------- */}
//       <div className="features-section mt-5 text-center">
//         <h4 className="fw-bold mb-4  text-left">Features</h4>
//         <div className="feature-image mt-4 ">
//           <img src={ct1} alt="model" className="img-fluid rounded shadow-sm"  style={{ maxWidth: "100%" }} />
//           {/* <div className="feature-label text-start">
//             <p className="fw-bold mb-0">Solace Asmi Ladies<br />Jacket V3 Black Neon</p>
//             <small className="text-muted">Perfect fit for adventure rides.</small>
//           </div> */}
//         </div>

//         {/* Product zoom/closeup image */}
//         <div className="mt-4 feature-image">
//           <img
//             src={ct2}
//             alt="closeup"
//             className="img-fluid rounded shadow-sm"
//             style={{ maxWidth: "100%" }}
//           />
//         </div>
//       </div>

//       {/* ---------- Reviews Section ---------- */}
//       <div className="review-section mt-5 bg-light p-4 rounded">
//         <h4 className="fw-bold mb-4">Reviews</h4>

//         <div className="row align-items-center mb-4">
//           <div className="col-md-3 text-center">
//             <h1 className="display-5 fw-bold text-warning">{product.rating}</h1>
//             <p className="mb-0">Out of 5</p>
//           </div>
//           <div className="col-md-9">
//             {["Excellent", "Good", "Average", "Poor"].map((label, index) => (
//               <div className="d-flex align-items-center mb-2" key={index}>
//                 <span className="me-3" style={{ width: "80px" }}>
//                   {label}
//                 </span>
//                 <div className="progress flex-fill" style={{ height: "6px" }}>
//                   <div
//                     className="progress-bar bg-warning"
//                     style={{ width: `${80 - index * 20}%` }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Reviews List */}
//         <div className="review-list">
//           {[
//             {
//               name: "Steve Gary",
//               text: "Very comfortable and lightweight jacket! Perfect fit for women riders.",
//               date: "02 Sep 2025",
//             },
//             {
//               name: "Maya Khan",
//               text: "Great ventilation and perfect for long rides. Absolutely love the color.",
//               date: "12 Aug 2025",
//             },
//             {
//               name: "Danny King",
//               text: "Good quality and stylish design. Would definitely recommend it.",
//               date: "01 Jul 2025",
//             },
//           ].map((r, i) => (
//             <div key={i} className="p-3 mb-3 bg-white rounded shadow-sm">
//               <div className="d-flex justify-content-between mb-1">
//                 <h6 className="fw-semibold mb-0">{r.name}</h6>
//                 <small className="text-muted">{r.date}</small>
//               </div>
//               <p className="mb-0 text-muted">{r.text}</p>
//             </div>
//           ))}

//           <div className="text-center mt-3">
//             <button className="btn btn-outline-secondary btn-sm px-4">
//               Load More
//             </button>
//           </div>
//         </div>
//       </div>
// </div>
//       {/* ---------- Related Products ---------- */}
//       <div className="related-section mt-5">
//         <h4 className="fw-bold mb-3">Related Products</h4>
//         <div className="row g-4">
//           {[1, 2, 3, 4].map((n) => (
//             <div className="col-6 col-md-3" key={n}>
//               <div className="card border-0 shadow-sm h-100 product-card">
//                 <img src={placeholder} className="card-img-top" alt="related" />
//                 <div className="card-body text-center">
//                   <h6 className="card-title">Product {n}</h6>
//                   <p className="text-danger fw-semibold mb-0">₹ 7,999</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
