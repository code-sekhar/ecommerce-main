import React, { useRef } from 'react';
import Slider from "react-slick";
import SectionHeader from "@/Components/small_component/SectionHeader.jsx";
import BikeCard from "@/Components/small_component/BikeCard.jsx";
// Slick CSS import
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Example brand images (Replace with real ones)
import brand1 from "../../../../public/img/b1.png";
import brand2 from "../../../../public/img/b1.png";
import brand3 from "../../../../public/img/b1.png";
import brand4 from "../../../../public/img/b1.png";
import brand5 from "../../../../public/img/b1.png";


const Bike = ({ bikes }) => {
    const sliderRef = useRef(null);

    const handleLeftClick = () => {
        sliderRef.current.slickPrev();
    };

    const handleRightClick = () => {
        sliderRef.current.slickNext();
    };

    // Slick settings
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 6,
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

    // Example brand data
    const brandList = [
        { image: brand1, link: "/brand/nike", title: "Nike" },
        { image: brand2, link: "/brand/adidas", title: "Adidas" },
        { image: brand3, link: "/brand/puma", title: "Puma" },
        { image: brand4, link: "/brand/reebok", title: "Reebok" },
        { image: brand5, link: "/brand/converse", title: "Converse" },
    ];

    return (
        <div className="brand_section">
            <div className="section_heading">
                <SectionHeader
                    title="Shop by"
                    highlight="Bike"
                    onLeftClick={handleLeftClick}
                    onRightClick={handleRightClick}
                />
            </div>

            <div className="brand_slider_section">
                <div className="container">

                    <Slider ref={sliderRef} {...settings}>
                        {bikes.map((bike, index) => (

                            <div key={index} className="px-2">

                                {/* <BikeCard
                                    bikeImage={bike.image ? `/storage/${bike.image}` : "/img/default.png"}
                                    bikeLink={`/product?bike=${bike.slug}`}
                                    bikeTitle={bike.name}
                                /> */}
                                <BikeCard
                                    bikeImage={bike.image ? `/storage/${bike.image}` : "/img/default.png"}
                                    bikeLink={`/bike-model?bike=ktm`}
                                    bikeTitle={bike.name}
                                />
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    );
};

export default Bike;
