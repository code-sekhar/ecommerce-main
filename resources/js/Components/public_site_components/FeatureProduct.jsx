import SectionHeader from "@/Components/small_component/SectionHeader.jsx";
import FeaturedProductsCard from "@/Components/small_component/FeaturedProductsCard.jsx";
import Bg_mask_dark from "../../../../public/img/bg_mask_dark.png";
import yellow_bg from "../../../../public/img/yellow_bg.png";
import red_bg from "../../../../public/img/red_bg.png";
import pdf1 from "../../../../public/img/pdf1.png";
import pdf2 from "../../../../public/img/c1.png";
import pdf3 from "../../../../public/img/c2.png";
import b_logo from "../../../../public/img/b_logo.png";
import r_logo from "../../../../public/img/rr1.png";
import trs from "../../../../public/img/trs.png";
import React, { useRef } from 'react';
import Slider from "react-slick";
// Slick CSS import
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const featuredProducts = [
    {
        brandName: "Bluarmor",
        logo: b_logo,
        productImage: pdf1,
        background: Bg_mask_dark,
        offerText: "UP to 80% OFF",
        feature_product_card_bg_change:"parent_dark"
    },
    {
        brandName: "Raida",
        logo: r_logo,
        productImage: pdf2,
        background: yellow_bg,
        offerText: "UP to 70% OFF",
        feature_product_card_bg_change:"parent_yellow"
    },
    {
        brandName: "Tarmac",
        logo: trs,
        productImage: pdf3,
        background: red_bg,
        offerText: "UP to 60% OFF",
        feature_product_card_bg_change:"parent_red"
    }
];
// Slick settings
const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false, // Arrows disable because we control from SectionHeader
    responsive: [
        {
            breakpoint: 1024,
            settings: { slidesToShow: 4 }
        },
        {
            breakpoint: 768,
            settings: { slidesToShow: 3 }
        },
        {
            breakpoint: 480,
            settings: { slidesToShow: 2 }
        }
    ]
};
const FeatureProduct=()=>{
    const sliderRef = useRef(null);

    const handleLeftClick = () => {
        sliderRef.current.slickPrev();
    };

    const handleRightClick = () => {
        sliderRef.current.slickNext();
    };
    return(
        <>
        <div className="feature_sections">
            <div className="ft_header">
                <SectionHeader
                    highlight="  Products"
                                title="Featured"
                                onLeftClick={handleLeftClick}
                                onRightClick={handleRightClick}
                />
            </div>
            <div className="feature_product_slider">
                <div className="container">
                    <div className="row">
                        <Slider ref={sliderRef} {...settings}>
                        {featuredProducts.map((product, index) => (
                                <FeaturedProductsCard key={index} {...product} />
                        ))}
                        </Slider>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
}
export default FeatureProduct;
