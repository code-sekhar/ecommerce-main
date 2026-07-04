import React from 'react';
import { Link } from '@inertiajs/react'; // যদি তুমি Inertia ব্যবহার করো
import '../../../css/brand.css';
const BikeCard=({ bikeImage, bikeLink = '#', bikeTitle })=>{
    return(
        <>
            <div className="brand_card">
                <Link href={bikeLink}>
                    <div className="brand_card_inner">
                        {/* Brand Logo */}
                        <div className="inner_brand_logo">
                        <span>
                            <img src={bikeImage} alt={bikeTitle || 'Bike'}/>
                        </span>
                        </div>
                    </div>
                </Link>
            </div>
        </>
    );
}
export default BikeCard;
