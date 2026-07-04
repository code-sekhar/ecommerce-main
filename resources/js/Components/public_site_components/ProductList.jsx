import React from "react";
import { Link } from "@inertiajs/react";
import ProductCard from "@/Components/small_component/ProductCard.jsx";
import "../../../css/brand.css";
import "../../../css/public_site_style.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import { toast } from "react-toastify";
export default function ProductList({ products }) {
 console.log("ProductList received products:", products);
 const addToCart = (product) => {

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        window.dispatchEvent(new Event("cartUpdated"));

        toast.success(`${product.name} added to cart!`);
    };

    return (
        <>
            <div className="product_list_wrapers">
                <div className="row">
                    {products.length > 0 ? (
                        products.map((product) => (
                            // <ProductCard key={product.id} product={product} />
                            <div  key={product.id} className="col-lg-4 col-xl-4 col-md-4 col-6">
                                 <Link href={route('products.show', product.id)}>
                                <ProductCard
                                    productImage={product.images ? `/storage/${JSON.parse(product.images)[0]}` : "/img/default.png"}

                                    badgeImage={product.badgeImage}
                                    title={product.name}
                                    price={product.price}
                                    ratingCount={product.rating}
                                    ratingValue={product.rating}

                                    onAddToCart={(e) => {
                                                e.preventDefault(); // prevent redirect when clicking Add to Cart
                                                addToCart(product);
                                            }}
                                    onWishlistClick={() =>
                                        toast.info(`${product.name} added to wishlist`)
                                    }
                                />
                                </Link>
                            </div>
                        ))
                    ) : (
                        <p className="col-span-full text-center text-gray-500">
                            No products found
                        </p>
                    )}
                </div>
            </div>
        </>
    );
}
