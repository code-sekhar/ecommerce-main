import React, { useRef } from 'react';
import Slider from "react-slick";
import SectionHeader from "@/Components/small_component/SectionHeader.jsx";
import BrandCard from "@/Components/small_component/BrandCard.jsx";
import { useEffect } from "react";
// Slick CSS import
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";

// Example brand images (Replace with real ones)
import brand1 from "../../../../public/img/b_l_1.png";
import brand2 from "../../../../public/img/b_l_1.png";
import brand3 from "../../../../public/img/b_l_1.png";
import brand4 from "../../../../public/img/b_l_1.png";
import brand5 from "../../../../public/img/b_l_1.png";

const Brand = ({ brands }) => {
    const sliderRef = useRef(null);
    console.log("Brands in Brand component:", brands);

    const handleLeftClick = () => {
        sliderRef.current.slickPrev();
    };

    const handleRightClick = () => {
        sliderRef.current.slickNext();
    };

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        arrows: false,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 4 } },
            { breakpoint: 768, settings: { slidesToShow: 3 } },
            { breakpoint: 480, settings: { slidesToShow: 2 } }
        ]
    };

    const brandList = [
        { image: brand1, title: "Nike", name: "nike" },
        { image: brand2, title: "Adidas", name: "adidas" },
        { image: brand3, title: "Puma", name: "puma" },
        { image: brand4, title: "Reebok", name: "reebok" },
        { image: brand5, title: "Converse", name: "converse" },
    ];

    return (
        <div className="brand_section">
            <div className="section_heading">
                <SectionHeader
                    title="Shop by"
                    highlight="Brand"
                    onLeftClick={handleLeftClick}
                    onRightClick={handleRightClick}
                />
            </div>

            <div className="brand_slider_section">
                <div className="container">
                    <Slider ref={sliderRef} {...settings}>
                        {/*{brandList.map((brand, index) => (*/}
                            {brands.map((brand, index) => (

                            <div
                                key={index}
                                className="px-2"

                            >
                                <BrandCard
                                    brandImage={brand.image ? `/storage/${brand.image}` : "/img/default.png"}
                                    brandTitle={brand.name}
                                    brandLink={`/product?brand=${brand.slug}`}
                                />
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    );
};

export default Brand;
