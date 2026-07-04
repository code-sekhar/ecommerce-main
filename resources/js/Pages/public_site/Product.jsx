import Header from "@/Components/public_site_components/Header.jsx";
import Footer from "@/Components/public_site_components/Footer.jsx";
//import { products as allProducts } from "@/data/products.js";

import React, {useEffect, useState} from "react";
import Filters from "@/Components/small_component/Filters.jsx";
import ProductList from "@/Components/public_site_components/ProductList.jsx";
import {useLocation} from "react-router-dom";
import {usePage} from "@inertiajs/react";
// import Filters from "./components/Filters";
// import ProductList from "./components/ProductList";
// import { products as allProducts } from "./data/products";

export default function Product() {
    const queryParams = new URLSearchParams(window.location.search);

    const categoryFromUrl = queryParams.get("category");
    const brandFromUrl = queryParams.get("brand");

  //  const location = useLocation();
   //const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl || "");
   const [selectedCategory, setSelectedCategory] = useState(
       categoryFromUrl || ""
    );
   // const { products } = usePage().props;
    const [selectedBrand, setSelectedBrand] = useState(
        brandFromUrl ? [brandFromUrl] : []
    );
   // const [priceRange, setPriceRange] = useState(5000);
   const [priceRange, setPriceRange] = useState([0, 5000]);
    const [sortOption, setSortOption] = useState("");

    //const categories = [...new Set(products.map((p) => p.category_id))];
    const { products, categories,brands } = usePage().props;
    // const categories = [
    //     ...new Map(
    //         products
    //             .filter((p) => p.category)
    //             .map((p) => [
    //                 p.category.slug,
    //                 {
    //                     name: p.category.name,
    //                     slug: p.category.slug,
    //                 },
    //             ])
    //     ).values(),
    // ];
    // const brands = [
    //     ...new Set(
    //         products
    //             .map((p) => p.brand?.name)
    //             .filter(Boolean)
    //     )
    // ];
    console.log("All categories:", categories);
    console.log("All product:", products);
    const filteredProducts = products
        .filter((p) =>
            selectedCategory
                ? p.category?.slug?.toLowerCase() ===
                selectedCategory.toLowerCase()
                : true
        )
        .filter((p) =>
            selectedBrand.length > 0
                ? selectedBrand.includes(p.brand?.name)
                : true
        )
        .filter((p) => p.price <= priceRange[1])
        .sort((a, b) => {
            if (sortOption === "low-high") return a.price - b.price;
            if (sortOption === "high-low") return b.price - a.price;
            return 0;
        });
    console.log("Filtered Products:", filteredProducts);
    console.log("Selected Category:", categories);

    // const filteredProducts = allProducts
    // .filter((p) =>
    //     selectedCategory
    //         ? p.category.toLowerCase() === selectedCategory.toLowerCase()
    //         : true
    // )
    // .filter((p) =>
    //     selectedBrand.length > 0 ? selectedBrand.includes(p.brand) : true
    // )
    // .filter((p) => p.price <= priceRange)
    // .sort((a, b) => {
    //     if (sortOption === "low-high") return a.price - b.price;
    //     if (sortOption === "high-low") return b.price - a.price;
    //     return 0;
    // });

    return (
        <div className="page_main">
            <div className="container">
                <div className="row">
                    <div className="col-xl-3 col-lg-4">
                        <Filters
                            categories={categories}
                            brands={brands}
                            selectedCategory={selectedCategory}
                            setSelectedCategory={setSelectedCategory}
                            selectedBrand={selectedBrand}
                            setSelectedBrand={setSelectedBrand}
                            priceRange={priceRange}
                            setPriceRange={setPriceRange}
                        />
                    </div>
                    <div className="col-xl-9 col-lg-8">
                        <div className="flex-1">
                            <div className="flex justify-between items-center product_page_padding">
                                <p className="product_counters">
                                    Selected Products:
                                    <span>
                                    {filteredProducts.length}
                                </span>
                                </p>
                                <select
                                    className="border p-2 rounded"
                                    value={sortOption}
                                    onChange={(e) => setSortOption(e.target.value)}
                                >
                                    <option value="">Sort By</option>
                                    <option value="low-high">Price: Low to High</option>
                                    <option value="high-low">Price: High to Low</option>
                                </select>
                            </div>
                            <ProductList products={filteredProducts}/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
