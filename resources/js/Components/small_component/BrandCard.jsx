import React from 'react';
import { Link } from '@inertiajs/react'; // যদি তুমি Inertia ব্যবহার করো
import '../../../css/brand.css';
import { router } from '@inertiajs/react';
const BrandCard = ({ brandImage, brandLink, brandTitle }) => {
    const goToBrand = () => {
        router.visit(brandLink);
    };
    return (
        <div className="brand_card">
            <div  onClick={goToBrand}>
                <div className="brand_card_inner only_brands">
                    {/* Brand Logo */}
                    <div className="inner_brand_logo">
                        <span>
                            <img src={brandImage} alt={brandTitle || 'Brand'} />
                        </span>
                    </div>

                    {/* Brand Title */}
                    <div className="brand_title">
                        <h4>{brandTitle}</h4>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrandCard;
