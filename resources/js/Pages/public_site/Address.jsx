
// export default Address;
import React, { useState, useEffect } from "react";
import { usePage, Link, router } from "@inertiajs/react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../../css/CartPage.css";
import StepProgress from "@/Components/public_site_components/StepProgress.jsx";
import { toast } from "react-toastify";
import plus from "../../../../public/img/plus-circle.png";
import upi from "../../../../public/img/upi.png";
import bajaj from "../../../../public/img/bajaj.png";
import snipmint from "../../../../public/img/snapmint.png";
import cards from "../../../../public/img/cards.png";
const Address = () => {
    // 🧭 Laravel থেকে আসা props
    const { address } = usePage().props;

    // লোকাল state
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [addresses, setAddresses] = useState(address || []);

    // 🛒 LocalStorage থেকে cart data আনছি
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(storedCart);
    }, []);

    // 💰 মোট দাম বের করছি
    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    // ✅ Address select
    const handleSelect = (id) => setSelectedAddress(id);

    //  Address remove
    const handleRemove = (id) => {
        if (confirm("Are you sure you want to remove this address?")) {
            router.delete(`/checkout/address/${id}`, {
                onSuccess: () => {
                    setAddresses(addresses.filter((a) => a.id !== id));
                    toast.info("Address removed successfully");
                },
                onError: () => toast.error("Failed to remove address"),
            });
        }
    };

    // ✏️ Edit address
    const handleEdit = (id) => {
        router.visit(`/checkout/add-address?id=${id}`);
    };

    // ➕ Add new address
    const handleAddNew = () => {
        router.visit(`/checkout/add-address`);
    };

    return (
        <div className="cart-page container-fluid bg-light py-4">
            <div className="container">
                <div className="row">
                    {/* Left Section */}
                    <div className="col-lg-8">
                        <div className="multisteep_sections mb-3">
                            <StepProgress currentStep={2} />
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5>Saved Addresses</h5>
                            <button
                                className="btn btn-link text-danger fw-bold d-flex align-items-center gap-2"
                                onClick={handleAddNew}
                            >
                                <span>
                                    <img src={plus} alt="" srcset="" />
                                </span>
                                 Add New Address
                            </button>
                        </div>

                        {/* Address List */}
                        {addresses.length > 0 ? (
                            addresses.map((item) => (
                                <div
                                    key={item.id}
                                    className={`card mb-3 p-3 ${
                                        selectedAddress === item.id
                                            ? "border border-danger"
                                            : ""
                                    }`}
                                    onClick={() => handleSelect(item.id)}
                                >
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center">
                                            <input
                                                type="radio"
                                                name="address"
                                                checked={selectedAddress === item.id}
                                                onChange={() => handleSelect(item.id)}
                                                className="form-check-input me-3"
                                            />
                                            <div>
                                                <h6 className="mb-0">
                                                    {item.owner_name || "Unnamed"}
                                                </h6>
                                                <p className="text-muted mb-0 small">
                                                    {item.address}, {item.city}, {item.state} - {item.zip}
                                                </p>
                                            </div>
                                        </div>
                                        <div>
                                            <button
                                                className="btn btn-link text-success p-0 me-3"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleEdit(item.id);
                                                }}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="btn btn-link text-danger p-0"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleRemove(item.id);
                                                }}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center text-muted py-5">
                                <p>No address found 😢</p>
                                <button
                                    className="btn btn-danger d-flex align-items-center gap-2"
                                    onClick={handleAddNew}
                                >
                                    <span>
                                        <img src={plus} alt="" srcset="" />
                                    </span>
                                 Add Your First Address
                                </button>
                            </div>
                        )}

                        <div className="d-flex justify-content-between mt-4">
                            <Link
                                href="/cart"
                                className="btn btn-outline-secondary"
                            > Return to cart
                            </Link>
                            <Link
                                href="/checkout/payment"
                                className="btn btn-danger"
                            >
                                Continue with shipping
                            </Link>
                        </div>
                    </div>

                    {/* ✅ Right Section - Dynamic Price Summary */}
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

                            <button
                                className="btn btn-success w-100 mt-3"
                                onClick={() => {
                                    if (!selectedAddress) {
                                        toast.error("Please select an address before continuing.");
                                        return;
                                    }
                                    router.visit("/checkout/payment", {
                                        data: { address_id: selectedAddress },
                                    });
                                }}
                            >
                                Proceed to Payment
                            </button>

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
};

export default Address;
