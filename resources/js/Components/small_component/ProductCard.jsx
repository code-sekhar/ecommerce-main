// import product_1 from "../../../../public/img/pp1.png";
// import bad_new from "../../../../public/img/bad_new.png";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faHeart } from '@fortawesome/free-regular-svg-icons'
// const ProductCard = ({}) => {
//   return(
//       <>
//       <div className="product_cards">
//           <div className="top_badge">
//               <div className="left_bdg">
//                   <span>
//                       <img src={bad_new} alt=""/>
//                   </span>
//               </div>
//               <div className="love_react">
//                   <a href="">
//                       <span>
//                           <FontAwesomeIcon icon={faHeart} />
//                       </span>
//                   </a>
//               </div>
//           </div>
//           <esection></esection>
//           <div className="inner_product_cards">
//               <div className="product_pocket_image">
//                   <img src={product_1} alt=""/>
//               </div>
//               <div className="product_content">
//                 <div className="product_heading">
//                     <h4>
//                         Korda Edge 2.0 Motorcycle Jacket – CE Level 2 Armor
//                     </h4>
//                 </div>
//                 <div className="rattings">
//                         <span>
//                             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"
//                                  fill="none">
//                                   <g clipPath="url(#clip0_46_184)">
//                                     <path
//                                         d="M9.53834 1.60996C9.70914 1.19932 10.2909 1.19932 10.4617 1.60996L12.5278 6.57744C12.5998 6.75056 12.7626 6.86885 12.9495 6.88383L18.3123 7.31376C18.7556 7.3493 18.9354 7.90256 18.5976 8.19189L14.5117 11.6919C14.3693 11.8139 14.3071 12.0053 14.3506 12.1876L15.5989 17.4208C15.7021 17.8534 15.2315 18.1954 14.8519 17.9635L10.2606 15.1592C10.1006 15.0615 9.89938 15.0615 9.73937 15.1592L5.14806 17.9635C4.76851 18.1954 4.29788 17.8534 4.40108 17.4208L5.64939 12.1876C5.69289 12.0053 5.6307 11.8139 5.48831 11.6919L1.40241 8.19189C1.06464 7.90256 1.24441 7.3493 1.68773 7.31376L7.05054 6.88383C7.23744 6.86885 7.40024 6.75056 7.47225 6.57744L9.53834 1.60996Z"
//                                         fill="#F7BA1E"/>
//                                   </g>
//                                   <defs>
//                                     <clipPath id="clip0_46_184">
//                                       <rect width="20" height="20" fill="white"/>
//                                     </clipPath>
//                                   </defs>
//                                 </svg>
//                         </span>
//                         <h5>(4.5) 3221</h5>
//                     </div>
//                 <div className="price_cd">
//                         <h4>
//                             <span>
//                                 ₹
//                             </span> 1999.99
//                         </h4>
//                     </div>
//
//               </div>
//               <div className="product_action">
//                   <a href="" className="add_cart_buye">
//                       <span>
//                           <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20"
//                                fill="none">
//                               <g clipPath="url(#clip0_46_274)">
//                                 <path
//                                     d="M1.33334 0.833252H4.66668L6.90001 11.9916C6.97621 12.3752 7.18493 12.7199 7.48963 12.9652C7.79433 13.2104 8.17559 13.3407 8.56668 13.3333H16.6667C17.0578 13.3407 17.439 13.2104 17.7437 12.9652C18.0484 12.7199 18.2571 12.3752 18.3333 11.9916L19.6667 4.99992H5.50001M8.83334 17.4999C8.83334 17.9602 8.46025 18.3333 8.00001 18.3333C7.53977 18.3333 7.16668 17.9602 7.16668 17.4999C7.16668 17.0397 7.53977 16.6666 8.00001 16.6666C8.46025 16.6666 8.83334 17.0397 8.83334 17.4999ZM18 17.4999C18 17.9602 17.6269 18.3333 17.1667 18.3333C16.7064 18.3333 16.3333 17.9602 16.3333 17.4999C16.3333 17.0397 16.7064 16.6666 17.1667 16.6666C17.6269 16.6666 18 17.0397 18 17.4999Z"
//                                     stroke="#23272F" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
//                               </g>
//                               <defs>
//                                 <clipPath id="clip0_46_274">
//                                   <rect width="20" height="20" fill="white" transform="translate(0.5)"/>
//                                 </clipPath>
//                               </defs>
//                           </svg>
//                       </span>
//                       Add to cart
//                   </a>
//               </div>
//           </div>
//       </div>
//       </>
//   );
// }
// export default ProductCard;
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-regular-svg-icons';

const ProductCard = ({
                         badgeImage,
                         productImage,
                         title,
                         ratingValue,
                         ratingCount,
                         price,
                         onAddToCart,
                         onWishlistClick,
                         category,
                         brand
                     }) => {
    return (
        <div className="product_cards">
            <div className="top_badge">
                <div className="left_bdg">
                    {badgeImage && (
                        <span>
              <img src={badgeImage} alt="badge" />
            </span>
                    )}
                </div>
                <div className="love_react">
                    <button
                        onClick={onWishlistClick}
                        className="wishlist_btn"
                    >
                        <FontAwesomeIcon icon={faHeart} />
                    </button>
                </div>
            </div>

            <div className="inner_product_cards">
                <div className="product_pocket_image">
                    <img src={productImage} alt={title} />
                </div>

                <div className="product_content">
                    <div className="product_heading">
                        <h4>{title}</h4>
                    </div>

                    <div className="rattings">
                        <span>
                             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"
                                  fill="none">
                                  <g clipPath="url(#clip0_46_184)">
                                    <path
                                        d="M9.53834 1.60996C9.70914 1.19932 10.2909 1.19932 10.4617 1.60996L12.5278 6.57744C12.5998 6.75056 12.7626 6.86885 12.9495 6.88383L18.3123 7.31376C18.7556 7.3493 18.9354 7.90256 18.5976 8.19189L14.5117 11.6919C14.3693 11.8139 14.3071 12.0053 14.3506 12.1876L15.5989 17.4208C15.7021 17.8534 15.2315 18.1954 14.8519 17.9635L10.2606 15.1592C10.1006 15.0615 9.89938 15.0615 9.73937 15.1592L5.14806 17.9635C4.76851 18.1954 4.29788 17.8534 4.40108 17.4208L5.64939 12.1876C5.69289 12.0053 5.6307 11.8139 5.48831 11.6919L1.40241 8.19189C1.06464 7.90256 1.24441 7.3493 1.68773 7.31376L7.05054 6.88383C7.23744 6.86885 7.40024 6.75056 7.47225 6.57744L9.53834 1.60996Z"
                                        fill="#F7BA1E"/>
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_46_184">
                                      <rect width="20" height="20" fill="white"/>
                                    </clipPath>
                                  </defs>
                                </svg>
                        </span>
                        <h5>({ratingValue}) {ratingCount}</h5>
                    </div>

                    <div className="price_cd">
                        <h4>
                            <span>₹</span> {price}
                        </h4>
                    </div>
                </div>

                <div className="product_action">
                    <button
                        onClick={onAddToCart}
                        className="add_cart_buye"
                        style={{cursor: 'pointer'}}
                    >
                         <span>
                          <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20"
                               fill="none">
                              <g clipPath="url(#clip0_46_274)">
                                <path
                                    d="M1.33334 0.833252H4.66668L6.90001 11.9916C6.97621 12.3752 7.18493 12.7199 7.48963 12.9652C7.79433 13.2104 8.17559 13.3407 8.56668 13.3333H16.6667C17.0578 13.3407 17.439 13.2104 17.7437 12.9652C18.0484 12.7199 18.2571 12.3752 18.3333 11.9916L19.6667 4.99992H5.50001M8.83334 17.4999C8.83334 17.9602 8.46025 18.3333 8.00001 18.3333C7.53977 18.3333 7.16668 17.9602 7.16668 17.4999C7.16668 17.0397 7.53977 16.6666 8.00001 16.6666C8.46025 16.6666 8.83334 17.0397 8.83334 17.4999ZM18 17.4999C18 17.9602 17.6269 18.3333 17.1667 18.3333C16.7064 18.3333 16.3333 17.9602 16.3333 17.4999C16.3333 17.0397 16.7064 16.6666 17.1667 16.6666C17.6269 16.6666 18 17.0397 18 17.4999Z"
                                    stroke="#23272F" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
                              </g>
                              <defs>
                                <clipPath id="clip0_46_274">
                                  <rect width="20" height="20" fill="white" transform="translate(0.5)"/>
                                </clipPath>
                              </defs>
                          </svg>
                      </span> Add to cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
