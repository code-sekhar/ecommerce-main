import {Link} from "@inertiajs/react";
import React from "react";

const categorieCard =({ categorieImage, categorieLink = '#', categorieTitle })=>{
    return(
        <>
            <div className="brand_card">
                <Link href={categorieLink}>
                    <div className="categorieCard_inner">
                        {/* Brand Logo */}
                        <div className="inner_categorieCard_logo">
                        <span>
                            <img src={categorieImage} alt={categorieTitle || 'category'}/>
                        </span>
                        </div>

                        {/* Brand Title */}
                        <div className="brand_title">
                            <h4>{categorieTitle}</h4>
                        </div>
                    </div>
                </Link>
            </div>
        </>
    );
}
export default categorieCard;
