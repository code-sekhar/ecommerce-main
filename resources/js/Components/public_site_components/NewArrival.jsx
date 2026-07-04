
// // export default BestSelling;
// import React from "react";
// import SectionHeaderLink from "@/Components/small_component/SectionHeaderLink.jsx";
// import ProductCard from "@/Components/small_component/ProductCard.jsx";
// import { toast } from "react-toastify";
// const NewArrival = ({ products }) => {
//     console.log(products);
//     // ✅ LocalStorage ভিত্তিক Cart সেভ করার ফাংশন
//     const addToCart = (product) => {
//         let cart = JSON.parse(localStorage.getItem("cart")) || [];
//         const existing = cart.find(item => item.id === product.id);
//         if (existing) existing.quantity += 1;
//         else cart.push({ ...product, quantity: 1 });

//         localStorage.setItem("cart", JSON.stringify(cart));

//         // ✅ Trigger event
//         window.dispatchEvent(new Event("cartUpdated"));

//         toast.success(`${product.name} added to cart!`);
//     };


//     return (
//         <div className="new_arrival_section">
//             <div className="section_heading">
//                 <SectionHeaderLink highlight="Arrival" title="New" />
//             </div>

//             <div className="product_sections_main_content">
//                 <div className="container">
//                     <div className="row">
//                         {products.length > 0 ? (
//                             products.map((product) => (
//                                 <div key={product.id} className="col-lg-3 col-xl-3 col-md-4 col-6">
//                                     <ProductCard
//                                         productImage={product.image_url ?? "/img/default.png"}
//                                         badgeImage={product.is_new ? "/img/bad_new.png" : null}
//                                         title={product.name}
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
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default NewArrival;
import { Link } from "@inertiajs/react";
import React from "react";
import SectionHeaderLink from "@/Components/small_component/SectionHeaderLink.jsx";
import ProductCard from "@/Components/small_component/ProductCard.jsx";
import { toast } from "react-toastify";

const NewArrival = ({ products }) => {

    const addToCart = (product) => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        const existing = cart.find(item => item.id === product.id);
        if (existing) existing.quantity += 1;
        else cart.push({ ...product, quantity: 1 });

        localStorage.setItem("cart", JSON.stringify(cart));
        window.dispatchEvent(new Event("cartUpdated"));
        toast.success(`${product.name} added to cart!`);
    };

    return (
        <div className="new_arrival_section">
            <div className="section_heading">
                <SectionHeaderLink highlight="Arrival" title="New" />
            </div>

            <div className="product_sections_main_content">
                <div className="container">
                    <div className="row">
                        {products.length > 0 ? (
                            products.map((product) => (
console.log(product),
                                <div key={product.id} className="col-lg-3 col-xl-3 col-md-4 col-12">
                                    <Link href={route('products.show', product.id)}>
                                        <ProductCard

                                            productImage={product.images ? `/storage/${JSON.parse(product.images)[0]}` : "/img/default.png"}
                                            badgeImage={product.is_new ? "/img/bad_new.png" : null}
                                            title={
                                                    product.name.length > 10
                                                        ? product.name.slice(0, 50) + "."
                                                        : product.name
                                                }
                                            price={product.price}
                                            ratingCount={product.rating ?? "0"}
                                            ratingValue={product.rating ?? "4.0"}
                                            onAddToCart={(e) => {
                                                e.preventDefault(); // prevent redirect when clicking Add to Cart
                                                addToCart(product);
                                            }}
                                            onWishlistClick={() => alert(`Added ${product.name} to wishlist`)}
                                        />
                                    </Link>
                                </div>
                            ))
                        ) : (
                            <p className="text-center">No products found</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewArrival;
