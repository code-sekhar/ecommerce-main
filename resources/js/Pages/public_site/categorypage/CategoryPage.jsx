import React from "react";
import { usePage } from "@inertiajs/react";
import BikeModelItem from "@/Components/public_site_components/BikeModelItem";
import InnerHeader from "@/Components/small_component/InnerHeader.jsx";
import "../../../../css/brand.css";

const CategoryPage = () => {
    const { category } = usePage().props;

    return (
        <div className="bikePage py-5">
            <div className="content_section_header">
                <div className="section_heading">
                    {/*  Dynamic Title */}
                    <InnerHeader
                        highlight={category.name.split(" ")[1] || ""}
                        title={category.name.split(" ")[0] || ""}
                    />
                </div>
            </div>

            <div className="inner_content_BM">
                <div className="container">
                    <div className="row">

                        {/*  Dynamic Subcategories */}
                        {category.children.map((sub) => (
                            <div className="col-lg-3" key={sub.id}>
                                <BikeModelItem
                                    modelLink={`/product?category=${sub.slug}`}
                                    modelImage={sub.image_url || "/img/000000.png"}
                                    modelTitle={sub.name}
                                />
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default CategoryPage;
