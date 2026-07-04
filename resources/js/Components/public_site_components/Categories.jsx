import React, { useRef } from "react";
import Slider from "react-slick";
import SectionHeader from "@/Components/small_component/SectionHeader.jsx";
import CategorieCard from "@/Components/small_component/CategorieCard.jsx";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Categories = ({ categories }) => {
  const sliderRef = useRef(null);

  const handleLeftClick = () => sliderRef.current.slickPrev();
  const handleRightClick = () => sliderRef.current.slickNext();

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <div className="brand_section">
      <div className="section_heading">
        <SectionHeader
          title="Shop by"
          highlight="Categories"
          onLeftClick={handleLeftClick}
          onRightClick={handleRightClick}
        />
      </div>

      <div className="brand_slider_section">
        <div className="container">
          <Slider ref={sliderRef} {...settings}>
            {categories.map((category, index) => {
              console.log(category);
              const imagePath = category.image
                ? `/storage/${category.image}`
                : "/img/default.png";

              return (
                <div key={index} className="px-2">
                  <CategorieCard
                    categorieImage={imagePath}
                   // brandLink={`/product?brand=${brand.slug}`}
                    categorieLink={`/product?category=${category.slug}`}
                    categorieTitle={category.name}
                  />
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Categories;
