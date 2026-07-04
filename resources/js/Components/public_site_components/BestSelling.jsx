// // import SectionHeaderLink from "@/Components/small_component/SectionHeaderLink.jsx";
// // import React from "react";
// // import ProductCard from "@/Components/small_component/ProductCard.jsx";
// // import ProductImage from '../../../../public/img/pp1.png';
// // import ProductImage2 from '../../../../public/img/pp2.png';
// // import ProductImage3 from '../../../../public/img/pp3.png';
// // import ProductImage4 from '../../../../public/img/pp4.png';
// // import ProductImage5 from '../../../../public/img/pp5.png';
// // import ProductImage6 from '../../../../public/img/pp6.png';
// // import ProductImage7 from '../../../../public/img/pp7.png';
// // import ProductImage8 from '../../../../public/img/pp8.png';
// // import newBadge from '../../../../public/img/bad_new.png'
// // const wishListEvent = () => {
// //     console.log("Wishlist")
// // };
// // const products = [
// //     {
// //         id: 1,
// //         productImage: ProductImage,
// //         badgeImage: newBadge,
// //         title: "Korda Edge 2.0 Motorcycle Jacket – CE Level 2 Armor",
// //         price: "1999.99",
// //         ratingCount: "3221",
// //         ratingValue: "4.5",
// //     },
// //     {
// //         id: 2,
// //         productImage: ProductImage2,
// //         badgeImage: newBadge,
// //         title: "Another Stylish Motorcycle Jacket",
// //         price: "1799.99",
// //         ratingCount: "1200",
// //         ratingValue: "4.2",
// //     },
// //     {
// //         id: 3,
// //         productImage: ProductImage3,
// //         badgeImage: newBadge,
// //         title: "Premium Leather Motorcycle Jacket",
// //         price: "2499.99",
// //         ratingCount: "980",
// //         ratingValue: "4.8",
// //     },
// //     {
// //         id: 4,
// //         productImage: ProductImage4,
// //         badgeImage: newBadge,
// //         title: "Winter Warm Motorcycle Riding Jacket",
// //         price: "2199.99",
// //         ratingCount: "650",
// //         ratingValue: "4.3",
// //     },
// //     {
// //         id: 5,
// //         productImage: ProductImage5,
// //         badgeImage: newBadge,
// //         title: "Casual Biker Jacket – Waterproof",
// //         price: "1599.99",
// //         ratingCount: "890",
// //         ratingValue: "4.1",
// //     },
// //     {
// //         id: 6,
// //         productImage: ProductImage6,
// //         badgeImage: newBadge,
// //         title: "Racing Style Motorcycle Jacket",
// //         price: "2299.99",
// //         ratingCount: "540",
// //         ratingValue: "4.6",
// //     },
// //     {
// //         id: 7,
// //         productImage: ProductImage7,
// //         badgeImage: newBadge,
// //         title: "Adventure Touring Motorcycle Jacket",
// //         price: "2699.99",
// //         ratingCount: "710",
// //         ratingValue: "4.4",
// //     },
// //     {
// //         id: 8,
// //         productImage: ProductImage8,
// //         badgeImage: newBadge,
// //         title: "Urban Street Biker Jacket",
// //         price: "1899.99",
// //         ratingCount: "450",
// //         ratingValue: "4.0",
// //     }
// // ];
// // const BestSelling=()=>{
// //     return(
// //         <>
// //             <div className="best_selling_section">
// //                 <div className="section_heading">
// //                     <SectionHeaderLink highlight="Bestselling" title=""/>
// //                 </div>
// //                 <div className="product_sections_main_content">
// //                     <div className="container">
// //                         <div className="row">
// //                             {products.map((product) => (
// //                                 <div key={product.id} className="col-lg-3 col-xl-3 col-md-4 col-6">
// //                                     <ProductCard
// //                                         productImage={product.productImage}
// //                                         badgeImage={product.badgeImage}
// //                                         title={product.title}
// //                                         price={product.price}
// //                                         ratingCount={product.ratingCount}
// //                                         ratingValue={product.ratingValue}
// //                                         onAddToCart={() => alert(`Added ${product.title} to cart`)}
// //                                         onWishlistClick={() => alert(`Added ${product.title} to wishlist`)}
// //                                     />
// //                                 </div>
// //                             ))}
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>
// //         </>
// //     );
// // }
// // export default BestSelling;
// import React from "react";
// import { usePage } from "@inertiajs/react";
// import SectionHeaderLink from "@/Components/small_component/SectionHeaderLink.jsx";
// import ProductCard from "@/Components/small_component/ProductCard.jsx";

// const BestSelling = ({ products }) => {

//     console.log(products);
//     return (
//         <div className="best_selling_section">
//             <div className="section_heading">
//                 <SectionHeaderLink highlight="Bestselling" title="" />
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
//                                         ratingCount={product.rating_count ?? "0"}
//                                         ratingValue={product.rating_value ?? "4.0"}
//                                         onAddToCart={() => alert(`Added ${product.name} to cart`)}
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

// export default BestSelling;
// import React from "react";
// import SectionHeaderLink from "@/Components/small_component/SectionHeaderLink.jsx";
// import ProductCard from "@/Components/small_component/ProductCard.jsx";

// const BestSelling = ({ products }) => {

//     let cart = JSON.parse(localStorage.getItem("cart")) || [];
//     const existing = cart.find(item => item.id === product.id);
//     if (existing) existing.quantity += 1;
//     else cart.push({ ...product, quantity: 1 });
//     localStorage.setItem("cart", JSON.stringify(cart));

//     // Trigger custom event
//     window.dispatchEvent(new Event('cartUpdated'));



//     return (
//         <div className="best_selling_section">
//             <div className="section_heading">
//                 <SectionHeaderLink highlight="Bestselling" title="" />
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
//                                         ratingCount={product.rating_count ?? "0"}
//                                         ratingValue={product.rating_value ?? "4.0"}
//                                         // ✅ এখন আসল কাজ — Add to Cart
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

// export default BestSelling;
import React from "react";
import { Link } from "@inertiajs/react";
import SectionHeaderLink from "@/Components/small_component/SectionHeaderLink.jsx";
import ProductCard from "@/Components/small_component/ProductCard.jsx";
import { toast } from "react-toastify";
const BestSelling = ({ products }) => {
    console.log(products);
    const addToCart = (product) => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        const existing = cart.find(item => item.id === product.id);
        if (existing) existing.quantity += 1;
        else cart.push({ ...product, quantity: 1 });

        localStorage.setItem("cart", JSON.stringify(cart));

        // Trigger event
        window.dispatchEvent(new Event("cartUpdated"));

        toast.success(`${product.name} added to cart!`);
    };

console.log(products);
    return (
        <div className="best_selling_section">
            <div className="section_heading">
                <SectionHeaderLink highlight="Bestselling" title="" />
            </div>

            <div className="product_sections_main_content">
                <div className="container">
                    <div className="row">
                        {products.length > 0 ? (
                            products.map((product) => (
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
                                        // Add to Cart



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

export default BestSelling;
