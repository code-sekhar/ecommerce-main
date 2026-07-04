// import Bg_mask_dark from '../../../../public/img/bg_mask_dark.png';
// import pdf1 from '../../../../public/img/pdf1.png';
// import b_logo from '../../../../public/img/b_logo.png'
//
// const FeaturedProductsCard=()=>{
//     return(
//         <>
//             <div className="feature_card">
//                 <img src={Bg_mask_dark} alt=""/>
//                 <div className="inner_feature_card">
//                     <div className="feature_left_column">
//                         <div className="product_logo_name ">
//                             <h4>Bluarmor</h4>
//                         </div>
//                         <div className="product_logo">
//                             <img src={b_logo} alt=""/>
//                         </div>
//                         <h2>
//                             UP to 80% OFF
//                         </h2>
//                     </div>
//                     <div className="feature_right_column">
//                         <div className="product_pockers">
//                             <img src={pdf1} alt=""/>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// }
// export default FeaturedProductsCard;
import React from "react";

const FeaturedProductsCard = ({
                                  brandName,
                                  logo,
                                  productImage,
                                  background,
                                  offerText,
                                  feature_product_card_bg_change = ""
                              }) => {
    return (
        <div className={`feature_card ${feature_product_card_bg_change}`} >
            {background && <img src={background} alt="bg" />}
            <div className="inner_feature_card">
                <div className="feature_left_column">
                    <div className="product_logo_name">
                        <h4>{brandName}</h4>
                    </div>
                    <div className="product_logo">
                        <img src={logo} alt={`${brandName} logo`} />
                    </div>
                    <h2>{offerText}</h2>
                </div>
                <div className="feature_right_column">
                    <div className="product_pockers">
                        <img src={productImage} alt={`${brandName} product`} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeaturedProductsCard;
