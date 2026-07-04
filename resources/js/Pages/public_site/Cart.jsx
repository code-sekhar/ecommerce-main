// // import React from "react";
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import "../../../css/CartPage.css";
// // import StepProgress from "@/Components/public_site_components/StepProgress.jsx";
// // const Cart = () => {
// //     return (
// //         <div className="cart-page container-fluid bg-light py-4">
// //             <div className="container">
// //                 <div className="row">
// //                     {/* Left side - Cart Items */}
// //                     <div className="col-lg-8">
// //                         {/*<div className="d-flex align-items-center mb-4">*/}
// //                         {/*    <span className="step active">Cart</span>*/}
// //                         {/*    <span className="mx-3">›</span>*/}
// //                         {/*    <span className="step">Address</span>*/}
// //                         {/*    <span className="mx-3">›</span>*/}
// //                         {/*    <span className="step">Payment</span>*/}
// //                         {/*</div>*/}
// //                         <div className="multisteep_sections">
// //                             <StepProgress/>
// //                         </div>

// //                         {/* Cart Items */}
// //                         <div className="card mb-3 p-3 custom_align_cards_ins">
// //                             <div className="d-flex align-items-center">
// //                                 <img
// //                                     src="/img/jacket.png"
// //                                     alt="Jacket"
// //                                     className="cart-img me-3"
// //                                 />
// //                                 <div className="flex-grow-1 all_cart_data">
// //                                     <h6>Korda Edge 2.0 Motorcycle Jacket – CE Level 2 Armor</h6>
// //                                     <p className="text-muted small mb-1 clr_txt"><span>Color:</span> Warm Red</p>
// //                                     <span className="text-danger fw-bold">Save 50%</span>
// //                                     <p className="fw-bold cart_ing_price">₹1249.99</p>
// //                                 </div>
// //                                 <div className="d-flex flex-column">
// //                                     <div className="d-flex align-items-center justify-content-end">
// //                                         <button className="btn btn-sm btn-outline-secondary border_left_sides">-</button>
// //                                         <span className=" cart_counts_txt">1</span>
// //                                         <button className="btn btn-sm btn-outline-secondary border_right_sides">+</button>
// //                                     </div>
// //                                     <button className="btn btn-link text-danger ms-3">Remove</button>
// //                                 </div>
// //                             </div>
// //                         </div>

// //                         <div className="card mb-3 p-3 custom_align_cards_ins">
// //                             <div className="d-flex align-items-center">
// //                                 <img
// //                                     src="/img/helmet.png"
// //                                     alt="Helmet"
// //                                     className="cart-img me-3"
// //                                 />
// //                                 <div className="flex-grow-1 all_cart_data">
// //                                     <h6>EMotoraRYLAN Bicycle Helmet</h6>
// //                                     <p className="text-muted small mb-1 clr_txt"><span>Color:</span> Warm Red</p>
// //                                     <p className="fw-bold cart_ing_price">₹25.6</p>
// //                                 </div>
// //                                 <div className="d-flex flex-column">
// //                                     <div className="d-flex align-items-center justify-content-end">
// //                                         <button className="btn btn-sm btn-outline-secondary border_left_sides">-</button>
// //                                         <span className=" cart_counts_txt">1</span>
// //                                         <button className="btn btn-sm btn-outline-secondary border_right_sides">+</button>
// //                                     </div>
// //                                     <button className="btn btn-link text-danger ms-3">Remove</button>
// //                                 </div>
// //                             </div>
// //                         </div>

// //                         {/* You may also like */}
// //                         <h5 className="mt-4">You may also like</h5>
// //                         <div className="row">
// //                             <div className="col-md-4">
// //                                 <div className="card p-2">
// //                                     <img src="/img/jacket.png" className="w-100" alt="Jacket"/>
// //                                     <p className="small mt-2">
// //                                         Korda Edge 2.0 Motorcycle Jacket – CE Level 2 Armor
// //                                     </p>
// //                                     <p className="fw-bold">₹1999.99</p>
// //                                     <button className="btn btn-outline-primary w-100">
// //                                         Add to cart
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                             <div className="col-md-4">
// //                                 <div className="card p-2">
// //                                     <img src="/img/visor.png" className="w-100" alt="Visor"/>
// //                                     <p className="small mt-2">
// //                                         Ridex Titanium Smoked Visor – Compatible Ridex Titanium
// //                                     </p>
// //                                     <p className="fw-bold">₹950.00</p>
// //                                     <button className="btn btn-outline-primary w-100">
// //                                         Add to cart
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                             <div className="col-md-4">
// //                                 <div className="card p-2">
// //                                     <img src="/img/visor2.png" className="w-100" alt="Visor"/>
// //                                     <p className="small mt-2">
// //                                         SMK Gullwing Clear Visor – Scratch Resistant
// //                                     </p>
// //                                     <p className="fw-bold">₹400.00</p>
// //                                     <button className="btn btn-outline-primary w-100">
// //                                         Add to cart
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     </div>

// //                     {/* Right side - Price Summary */}
// //                     <div className="col-lg-4">
// //                         <div className="card p-3 shadow-sm">
// //                             <h6 className="mb-3">Price Summary</h6>
// //                             <p className="text-muted small">
// //                                 ✅ Standard Delivery by Fri, 16 Jun
// //                             </p>

// //                             <div className="mb-2">
// //                                 <label className="form-label">Discount Code</label>
// //                                 <div className="input-group">
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         value="BOOKRIDE50"
// //                                         readOnly
// //                                     />
// //                                     <span className="input-group-text text-success">✔</span>
// //                                 </div>
// //                             </div>

// //                             <div className="d-flex justify-content-between">
// //                                 <span>MRP</span>
// //                                 <span>₹3025.59</span>
// //                             </div>
// //                             <div className="d-flex justify-content-between">
// //                                 <span>Net Price</span>
// //                                 <span>₹1775.59</span>
// //                             </div>
// //                             <div className="d-flex justify-content-between text-danger">
// //                                 <span>Shipping Charges</span>
// //                                 <span>₹5.00</span>
// //                             </div>
// //                             <hr/>
// //                             <div className="d-flex justify-content-between fw-bold">
// //                                 <span>You need to pay</span>
// //                                 <span>₹1775.59</span>
// //                             </div>

// //                             <button className="btn btn-success w-100 mt-3">
// //                                 Proceed to Checkout
// //                             </button>

// //                             <div className="text-center mt-3 small text-muted">
// //                                 <p>✔ Secure Payment • 🚚 Free Delivery • 🔄 30 Days Easy Returns</p>
// //                                 <div>
// //                                     <img src="/img/phonepe.png" alt="PhonePe" className="pay-icon"/>
// //                                     <img src="/img/paytm.png" alt="Paytm" className="pay-icon"/>
// //                                     <img src="/img/upi.png" alt="UPI" className="pay-icon"/>
// //                                     <img src="/img/gpay.png" alt="Google Pay" className="pay-icon"/>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // };

// // export default Cart;
// import React, { useEffect, useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../../../css/CartPage.css";
// import StepProgress from "@/Components/public_site_components/StepProgress.jsx";
// import { toast } from "react-toastify";
// import { Inertia } from "@inertiajs/inertia";
// import upi from "../../../../public/img/upi.png";
// import bajaj from "../../../../public/img/bajaj.png";
// import snipmint from "../../../../public/img/snapmint.png";
// import cards from "../../../../public/img/cards.png";
// const Cart = () => {
//     const [cartItems, setCartItems] = useState([]);

//     // 🧩 Load cart from localStorage on page load
//     useEffect(() => {
//         const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
//         setCartItems(storedCart);
//     }, []);

//     // 🧩 Save cart to localStorage whenever it changes
//     useEffect(() => {
//         localStorage.setItem("cart", JSON.stringify(cartItems));
//         window.dispatchEvent(new Event("cartUpdated"));
//     }, [cartItems]);

//     // ➕ Increase quantity
//     const increaseQty = (id) => {
//         setCartItems((prev) =>
//             prev.map((item) =>
//                 item.id === id ? { ...item, quantity: item.quantity + 1 } : item
//             )
//         );
//     };

//     // ➖ Decrease quantity
//     const decreaseQty = (id) => {
//         setCartItems((prev) =>
//             prev.map((item) =>
//                 item.id === id && item.quantity > 1
//                     ? { ...item, quantity: item.quantity - 1 }
//                     : item
//             )
//         );
//     };

//     // ❌ Remove item
//     const removeItem = (id) => {
//         setCartItems((prev) => prev.filter((item) => item.id !== id));
//         toast.info("Item removed from cart");
//     };

//     // 💰 Calculate total
//     const total = cartItems.reduce(
//         (sum, item) => sum + item.price * item.quantity,
//         0
//     );

//     return (
//         <div className="cart-page container-fluid bg-light py-4">
//             <div className="container">
//                 <div className="row">
//                     {/* Left side - Cart Items */}
//                     <div className="col-lg-8">
//                         <div className="multisteep_sections mb-3">
//                             <StepProgress currentStep={1}/>
//                         </div>

//                         {cartItems.length === 0 ? (
//                             <div className="text-center py-5">
//                                 <h5>Your cart is empty 🛒</h5>
//                                 <p>Add some items to get started!</p>
//                             </div>
//                         ) : (
//                             cartItems.map((item) => (
//                                 console.log(item),
//                                 <div
//                                     key={item.id}
//                                     className="card mb-3 p-3 custom_align_cards_ins"
//                                 >
//                                     <div className="d-flex align-items-center">
//                                         <div className="cart_box_img  me-3">
//                                             <img
//                                                 src={item.image ? `/storage/${item.image}` : "/img/default.png"}
//                                                 alt={item.name}
//                                                 className="cart-img"
//                                             />
//                                         </div>
//                                         <div className="flex-grow-1 all_cart_data">
//                                             <h6>{item.name}</h6>
//                                             {item.color && (
//                                                 <p className="text-muted small mb-1 clr_txt">
//                                                     <span>Color:</span> {item.color}
//                                                 </p>
//                                             )}
//                                             {item.discount && (
//                                                 <span className="text-danger fw-bold">
//                                                     Save {item.discount}%
//                                                 </span>
//                                             )}
//                                             <p className="fw-bold cart_ing_price">
//                                                 ₹{Number(item.price).toFixed(2)}
//                                             </p>
//                                         </div>
//                                         <div className="d-flex flex-column align-items-end">
//                                             <div className="d-flex align-items-center justify-content-end">
//                                                 <button
//                                                     className="btn btn-sm btn-outline-secondary border_left_sides"
//                                                     onClick={() => decreaseQty(item.id)}
//                                                 >
//                                                     -
//                                                 </button>
//                                                 <span className="cart_counts_txt">
//                                                     {item.quantity}
//                                                 </span>
//                                                 <button
//                                                     className="btn btn-sm btn-outline-secondary border_right_sides"
//                                                     onClick={() => increaseQty(item.id)}
//                                                 >
//                                                     +
//                                                 </button>
//                                             </div>
//                                             <button
//                                                 className="btn btn-link text-danger mt-2"
//                                                 onClick={() => removeItem(item.id)}
//                                             >
//                                                 Remove
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))
//                         )}

//                         {/* Recommended products section */}
//                         <h5 className="mt-4">You may also like</h5>
//                         <div className="row">
//                             {[
//                                 { img: "/img/jacket.png", title: "Korda Edge 2.0 Jacket", price: 1999.99 },
//                                 { img: "/img/visor.png", title: "Ridex Titanium Visor", price: 950.0 },
//                                 { img: "/img/visor2.png", title: "SMK Gullwing Clear Visor", price: 400.0 },
//                             ].map((rec, idx) => (
//                                 <div key={idx} className="col-md-4">
//                                     <div className="card p-2">
//                                         <img src={rec.img} className="w-100" alt={rec.title} />
//                                         <p className="small mt-2">{rec.title}</p>
//                                         <p className="fw-bold">₹{rec.price}</p>
//                                         <button
//                                             className="btn btn-outline-primary w-100"
//                                             onClick={() => {
//                                                 const newItem = {
//                                                     id: Date.now(),
//                                                     name: rec.title,
//                                                     price: rec.price,
//                                                     image_url: rec.img,
//                                                     quantity: 1,
//                                                 };
//                                                 setCartItems((prev) => [...prev, newItem]);
//                                                 toast.success(`${rec.title} added to cart!`);
//                                             }}
//                                         >
//                                             Add to cart
//                                         </button>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                     {/* Right side - Price Summary */}
//                     <div className="col-lg-4">
//                         <div className="card p-3 shadow-sm">
//                             <h6 className="mb-3">Price Summary</h6>
//                             <p className="text-muted small">
//                                 ✅ Standard Delivery by Fri, 16 Jun
//                             </p>

//                             <div className="mb-2">
//                                 <label className="form-label">Discount Code</label>
//                                 <div className="input-group">
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         value="BOOKRIDE50"
//                                         readOnly
//                                     />
//                                     <span className="input-group-text text-success">✔</span>
//                                 </div>
//                             </div>

//                             <div className="d-flex justify-content-between">
//                                 <span>Items</span>
//                                 <span>{cartItems.length}</span>
//                             </div>
//                             <div className="d-flex justify-content-between">
//                                 <span>Total MRP</span>
//                                 <span>₹{total.toFixed(2)}</span>
//                             </div>
//                             <div className="d-flex justify-content-between text-danger">
//                                 <span>Shipping Charges</span>
//                                 <span>₹5.00</span>
//                             </div>
//                             <hr />
//                             <div className="d-flex justify-content-between fw-bold">
//                                 <span>You need to pay</span>
//                                 <span>₹{(total + 5).toFixed(2)}</span>
//                             </div>

//                             {/* <button className="btn btn-success w-100 mt-3">
//                                 Proceed to Checkout
//                             </button> */}
//                             <button
//                                 className="btn btn-success w-100 mt-3"
//                                 onClick={() => {
//                                     if (cartItems.length === 0) {
//                                     toast.error("Your cart is empty!");
//                                     return;
//                                     }

//                                     // Navigate to Checkout -> Address step
//                                     Inertia.get(route("checkout.address"));
//                                 }}
//                                 >
//                                 Proceed to Checkout
//                             </button>
//                             <div className="text-center mt-3 small text-muted">
//                                 <p>✔ Secure Payment • 🚚 Free Delivery • 🔄 30 Days Easy Returns</p>
//                                 <div className="d-flex gap-2">
//                                     <img src={cards} alt="card" className="pay-icon" />
//                                     <img src={upi} alt="UPI" className="pay-icon" />
//                                     <img src={bajaj} alt="Bajaj" className="pay-icon" />
//                                     <img src={snipmint} alt="snipmint" className="pay-icon" />
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };
// import React, { useEffect, useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../../../css/CartPage.css";
// import StepProgress from "@/Components/public_site_components/StepProgress.jsx";
// import { toast } from "react-toastify";
// import { Inertia } from "@inertiajs/inertia";
// import upi from "../../../../public/img/upi.png";
// import bajaj from "../../../../public/img/bajaj.png";
// import snipmint from "../../../../public/img/snapmint.png";
// import cards from "../../../../public/img/cards.png";
// import { usePage, Link, router } from "@inertiajs/react";
// import ProductCard from "@/Components/small_component/ProductCard.jsx";
// const Cart = () => {
//     const [cartItems, setCartItems] = useState([]);
//     const [products] = usePage().props;
//     // Load cart from localStorage
//     useEffect(() => {
//         const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
//         setCartItems(storedCart);
//     }, []);

//     // Save cart to localStorage whenever it changes
//     useEffect(() => {
//         localStorage.setItem("cart", JSON.stringify(cartItems));
//         window.dispatchEvent(new Event("cartUpdated"));
//     }, [cartItems]);

//     // Increase quantity
//     const increaseQty = (id) => {
//         setCartItems((prev) =>
//             prev.map((item) =>
//                 item.id === id ? { ...item, quantity: item.quantity + 1 } : item
//             )
//         );
//     };

//     // Decrease quantity
//     const decreaseQty = (id) => {
//         setCartItems((prev) =>
//             prev.map((item) =>
//                 item.id === id && item.quantity > 1
//                     ? { ...item, quantity: item.quantity - 1 }
//                     : item
//             )
//         );
//     };

//     // Remove item
//     const removeItem = (id) => {
//         setCartItems((prev) => prev.filter((item) => item.id !== id));
//         toast.info("Item removed from cart");
//     };

//     // Calculate total
//     const total = cartItems.reduce(
//         (sum, item) => sum + item.price * item.quantity,
//         0
//     );

//     // Trim product name to 10 characters
//     const trimName = (name) => (name.length > 10 ? name.slice(0, 10) + "..." : name);

//     return (
//         <div className="cart-page container-fluid bg-light py-4">
//             <div className="container">
//                 <div className="row">
//                     {/* Left side - Cart Items */}
//                     <div className="col-lg-8">
//                         <div className="multisteep_sections mb-3">
//                             <StepProgress currentStep={1}/>
//                         </div>

//                         {cartItems.length === 0 ? (
//                             <div className="text-center py-5">
//                                 <h5>Your cart is empty 🛒</h5>
//                                 <p>Add some items to get started!</p>
//                             </div>
//                         ) : (
//                             cartItems.map((item) => (
//                                 <div
//                                     key={item.id}
//                                     className="card mb-3 p-3 custom_align_cards_ins"
//                                 >
//                                     <div className="d-flex align-items-center">
//                                         <div className="cart_box_img me-3">
//                                             <img
//                                                 src={item.image ? `/storage/${item.image}` : "/img/default.png"}
//                                                 alt={item.name}
//                                                 className="cart-img"
//                                             />
//                                         </div>
//                                         <div className="flex-grow-1 all_cart_data">
//                                             <h6>{trimName(item.name)}</h6>
//                                             {item.color && (
//                                                 <p className="text-muted small mb-1 clr_txt">
//                                                     <span>Color:</span> {item.color}
//                                                 </p>
//                                             )}
//                                             {item.discount && (
//                                                 <span className="text-danger fw-bold">
//                                                     Save {item.discount}%
//                                                 </span>
//                                             )}
//                                             <p className="fw-bold cart_ing_price">
//                                                 ₹{Number(item.price).toFixed(2)}
//                                             </p>
//                                         </div>
//                                         <div className="d-flex flex-column align-items-end">
//                                             <div className="d-flex align-items-center justify-content-end">
//                                                 <button
//                                                     className="btn btn-sm btn-outline-secondary border_left_sides"
//                                                     onClick={() => decreaseQty(item.id)}
//                                                 >
//                                                     -
//                                                 </button>
//                                                 <span className="cart_counts_txt">
//                                                     {item.quantity}
//                                                 </span>
//                                                 <button
//                                                     className="btn btn-sm btn-outline-secondary border_right_sides"
//                                                     onClick={() => increaseQty(item.id)}
//                                                 >
//                                                     +
//                                                 </button>
//                                             </div>
//                                             <button
//                                                 className="btn btn-link text-danger mt-2"
//                                                 onClick={() => removeItem(item.id)}
//                                             >
//                                                 Remove
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))
//                         )}

//                         {/* Recommended products section */}
//                         <h5 className="mt-4">You may also like</h5>
//                         <div className="row">
//                             {products.length > 0 ? (
//                             products.map((product) => (
//                                 <div key={product.id} className="col-lg-3 col-xl-3 col-md-4 col-6">
//                                     <ProductCard
//                                         productImage={product.images ? `/storage/${product.images}` : "/img/default.png"}
//                                         badgeImage={product.is_new ? "/img/bad_new.png" : null}
//                                         title={
//                                             product.name.length > 10
//                                                 ? product.name.slice(0, 50) + "."
//                                                 : product.name
//                                         }
//                                         price={product.price}
//                                         ratingCount={product.rating ?? "0"}
//                                         ratingValue={product.rating ?? "4.0"}
//                                         // ✅ Add to Cart
//                                         onAddToCart={() => addToCart(product)}
//                                         onWishlistClick={() => alert(`Added ${product.name} to wishlist`)}
//                                     />
//                                 </div>
//                             ))
//                         ) : (
//                             <p className="text-center">No products found</p>
//                         )}
//                         </div>
//                     </div>

//                     {/* Right side - Price Summary */}
//                     <div className="col-lg-4">
//                         <div className="card p-3 shadow-sm">
//                             <h6 className="mb-3">Price Summary</h6>
//                             <p className="text-muted small">
//                                 ✅ Standard Delivery by Fri, 16 Jun
//                             </p>

//                             <div className="mb-2">
//                                 <label className="form-label">Discount Code</label>
//                                 <div className="input-group">
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         value="BOOKRIDE50"
//                                         readOnly
//                                     />
//                                     <span className="input-group-text text-success">✔</span>
//                                 </div>
//                             </div>

//                             <div className="d-flex justify-content-between">
//                                 <span>Items</span>
//                                 <span>{cartItems.length}</span>
//                             </div>
//                             <div className="d-flex justify-content-between">
//                                 <span>Total MRP</span>
//                                 <span>₹{total.toFixed(2)}</span>
//                             </div>
//                             <div className="d-flex justify-content-between text-danger">
//                                 <span>Shipping Charges</span>
//                                 <span>0</span>
//                             </div>
//                             <hr />
//                             <div className="d-flex justify-content-between fw-bold">
//                                 <span>You need to pay</span>
//                                 <span>₹{(total + 0).toFixed(2)}</span>
//                             </div>

//                             <button
//                                 className="btn btn-success w-100 mt-3"
//                                 onClick={() => {
//                                     if (cartItems.length === 0) {
//                                         toast.error("Your cart is empty!");
//                                         return;
//                                     }
//                                     router.visit(`/checkout/address`);
//                                     // ✅ Use direct URL instead of route() helper to avoid resolveComponent error
//                                     // Inertia.get("/checkout/address");
//                                 }}
//                             >
//                                 Proceed to Checkout
//                             </button>

//                             <div className="text-center mt-3 small text-muted">
//                                 <p>✔ Secure Payment • 🚚 Free Delivery • 🔄 30 Days Easy Returns</p>
//                                 <div className="d-flex gap-2">
//                                     <img src={cards} alt="card" className="pay-icon" />
//                                     <img src={upi} alt="UPI" className="pay-icon" />
//                                     <img src={bajaj} alt="Bajaj" className="pay-icon" />
//                                     <img src={snipmint} alt="snipmint" className="pay-icon" />
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Cart;
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../../css/CartPage.css";
import StepProgress from "@/Components/public_site_components/StepProgress.jsx";
import { toast } from "react-toastify";
import { usePage, router } from "@inertiajs/react";
import ProductCard from "@/Components/small_component/ProductCard.jsx";

import upi from "../../../../public/img/upi.png";
import bajaj from "../../../../public/img/bajaj.png";
import snipmint from "../../../../public/img/snapmint.png";
import cards from "../../../../public/img/cards.png";
import "../../../css/public_site_style.css";

const Cart = () => {
    // Cart state
    const [cartItems, setCartItems] = useState([]);

    // Load products from Inertia props
    const { products } = usePage().props;

    // Load cart from localStorage
    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(storedCart);
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
        window.dispatchEvent(new Event("cartUpdated"));
    }, [cartItems]);

    // ✅ Add to cart function
    const addToCart = (product) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...prev, { ...product, quantity: 1 }];
            }
        });
        toast.success(`${product.name} added to cart 🛒`);
    };

    // Increase quantity
    const increaseQty = (id) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    // Decrease quantity
    const decreaseQty = (id) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    // Remove item
    const removeItem = (id) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
        toast.info("Item removed from cart 🗑️");
    };

    // Calculate total
    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    // Trim product name
    const trimName = (name) => (name.length > 10 ? name.slice(0, 10) + "..." : name);

    return (
        <div className="cart-page container-fluid bg-light py-4">
            <div className="container">
                <div className="row">
                    {/* ---------- Left side - Cart Items ---------- */}
                    <div className="col-lg-8">
                        <div className="multisteep_sections mb-3">
                            <StepProgress currentStep={1} />
                        </div>

                        {/* Empty cart message */}
                        {cartItems.length === 0 ? (
                            <div className="text-center py-5">
                                <h5>Your cart is empty 🛒</h5>
                                <p>Add some items to get started!</p>
                            </div>
                        ) : (
                            cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="card mb-3 p-3 custom_align_cards_ins"
                                >
                                    <div className="d-flex align-items-center">
                                        <div className="cart_box_img me-3">
                                            <img
                                                src={
                                                    item.image
                                                        ? `/storage/${item.image}`
                                                        : "/img/default.png"
                                                }
                                                alt={item.name}
                                                className="cart-img"
                                            />
                                        </div>
                                        <div className="flex-grow-1 all_cart_data">
                                            <h6>{trimName(item.name)}</h6>
                                            {item.color && (
                                                <p className="text-muted small mb-1 clr_txt">
                                                    <span>Color:</span> {item.color}
                                                </p>
                                            )}
                                            {item.discount && (
                                                <span className="text-danger fw-bold">
                                                    Save {item.discount}%
                                                </span>
                                            )}
                                            <p className="fw-bold cart_ing_price">
                                                ₹{Number(item.price).toFixed(2)}
                                            </p>
                                        </div>

                                        <div className="d-flex flex-column align-items-end">
                                            <div className="d-flex align-items-center justify-content-end">
                                                <button
                                                    className="btn btn-sm btn-outline-secondary border_left_sides"
                                                    onClick={() => decreaseQty(item.id)}
                                                >
                                                    -
                                                </button>
                                                <span className="cart_counts_txt">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    className="btn btn-sm btn-outline-secondary border_right_sides"
                                                    onClick={() => increaseQty(item.id)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <button
                                                className="btn btn-link text-danger mt-2"
                                                onClick={() => removeItem(item.id)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}

                        {/* ---------- Recommended Products ---------- */}
                        {/* <h5 className="mt-4">You may also like</h5>
                        <div className="row">
                            {products && products.length > 0 ? (
                                products.map((product) => (
                                    <div
                                        key={product.id}
                                        className="col-lg-4 col-md-4 col-6"
                                    >
                                        <ProductCard
                                            productImage={
                                                product.images
                                                    ? `/storage/${product.images}`
                                                    : "/img/default.png"
                                            }
                                            badgeImage={
                                                product.is_new ? "/img/bad_new.png" : null
                                            }
                                            title={
                                                product.name.length > 10
                                                    ? product.name.slice(0, 50) + "..."
                                                    : product.name
                                            }
                                            price={product.price}
                                            ratingCount={product.rating ?? "0"}
                                            ratingValue={product.rating ?? "4.0"}
                                            onAddToCart={() => addToCart(product)}
                                            onWishlistClick={() =>
                                                alert(`${product.name} added to wishlist ❤️`)
                                            }
                                        />
                                    </div>
                                ))
                            ) : (
                                <p className="text-center">No products found</p>
                            )}
                        </div> */}
                    </div>

                    {/* ---------- Right side - Price Summary ---------- */}
                    <div className="col-lg-4">
                        <div className="card p-3 shadow-sm">
                            <h6 className="mb-3">Price Summary</h6>
                            <p className="text-muted small">
                                ✅ Standard Delivery by Fri, 16 Jun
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
                                <span>₹0</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between fw-bold">
                                <span>You need to pay</span>
                                <span>₹{total.toFixed(2)}</span>
                            </div>

                            <button
                                className="btn btn-success w-100 mt-3"
                                onClick={() => {
                                    if (cartItems.length === 0) {
                                        toast.error("Your cart is empty!");
                                        return;
                                    }
                                    router.visit("/checkout/address");
                                }}
                            >
                                Proceed to Checkout →
                            </button>

                            <div className="text-center mt-3 small text-muted">
                                <p>✔ Secure Payment • 🚚 Free Delivery • 🔄 30 Days Easy Returns</p>
                                <div className="d-flex gap-2 justify-content-center">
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
};

export default Cart;
