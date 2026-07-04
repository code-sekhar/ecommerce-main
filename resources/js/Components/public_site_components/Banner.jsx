import { useState } from "react";
import Slider from "react-slick";
import { usePage } from "@inertiajs/react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import bannerBg from "../../../../public/img/bg.png";
import "../../../css/banner.css";

const Banner = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const { products } = usePage().props;

    // Safe filter
    const bannerProducts = (products || []).filter(
        (p) => p.is_banner === "yes" && p.status === "active"
    );
const trimText = (text, maxLength = 70) => {
    if (!text) return "";

    if (text.length <= maxLength) return text;

    const trimmed = text.substr(0, maxLength);
    return trimmed.substr(0, trimmed.lastIndexOf(" ")) + "...";
};

    const settings = {
        dots: false,
        arrows: false,
        infinite: bannerProducts.length > 1,
        autoplay: bannerProducts.length > 1,
        autoplaySpeed: 4000,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        beforeChange: (_, newIndex) => setCurrentSlide(newIndex),
    };

    // Safe image parser
    const getImage = (product) => {
        if (product?.images) {
            try {
                const parsed = JSON.parse(product.images);
                if (parsed.length > 0) {
                    return `/storage/${parsed[0]}`;
                }
            } catch (err) {
                return `/storage/${product.image}`;
            }
        }
        return `/storage/${product.image}`;
    };

    return (
        <div
            className="slider_section"
            style={{ backgroundImage: `url(${bannerBg})` }}
        >
            <div className="container">

                {bannerProducts.length > 0 ? (
                    <>
                        <Slider {...settings}>
                            {bannerProducts.map((product, index) => (
                                <div className="slider_item" key={index}>
                                    <div className="row align-items-center">
                                        <div className="col-lg-6">
                                            <div className="slider_content">
                                                <p className="slider_subtitle">
                                                    Best Deal Online on smart watches
                                                </p>

                                                <h2 className="slider_title">
{trimText(product.name, 50)}
                                                </h2>

                                                <p className="slider_desc">
                                                    Exclusive offer{" "}
                                                    <span style={{
                                                        color: "#3cb371",
                                                        fontWeight: "600"
                                                    }}>
                                                        – 35%
                                                    </span>{" "}
                                                    off this week.
                                                </p>

                                                <button className="shop_now_btn">
                                                    Shop Now
                                                </button>
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="slider_pocket">
                                                <div className="slider_img_wrapper">
                                                    <img
                                                        src={getImage(product)}
                                                        alt={product.name}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>

                        {/* Custom Counter */}
                        <div className="custom_dots">
                            <span className="current_number">
                                {String(currentSlide + 1).padStart(2, "0")}
                            </span>

                            <div className="progress_line">
                                <div
                                    className="progress_fill"
                                    style={{
                                        width: bannerProducts.length
                                            ? `${((currentSlide + 1) / bannerProducts.length) * 100}%`
                                            : "0%",
                                    }}
                                ></div>
                            </div>

                            <span className="total_number">
                                {String(bannerProducts.length).padStart(2, "0")}
                            </span>
                        </div>
                    </>
                ) : (
                    <div style={{ padding: "100px 0", textAlign: "center" }}>
                        No Banner Products Found
                    </div>
                )}

            </div>
        </div>
    );
};

export default Banner;
