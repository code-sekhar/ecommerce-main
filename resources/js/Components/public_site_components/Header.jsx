import '../../../css/public_site_style.css';
import logo from '../../../../public/img/logos.png';
import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
const Header = () => {
    const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
    const timeoutRef = useRef(null);

const handleMouseEnter = () => {
  if (timeoutRef.current) clearTimeout(timeoutRef.current);
  setIsMegaMenuOpen(true);
};

const handleMouseLeave = () => {
  timeoutRef.current = setTimeout(() => {
    setIsMegaMenuOpen(false);
  }, 200);
};
     const { auth } = usePage().props;
    const [cartCount, setCartCount] = useState(0);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
    updateCartCount();

    // LocalStorage change listener
    window.addEventListener("cartUpdated", updateCartCount);

    // cleanup
    return () => window.removeEventListener("cartUpdated", updateCartCount);
}, []);

    // LocalStorage থেকে cart count নিয়ে আসা
    const updateCartCount = () => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartCount(cart.reduce((acc, item) => acc + item.quantity, 0));
    };



  return (
      <>
      <div className="main_header">
          <div className="offer_section">
              <div className="container">
                  <div className="row">
                      <div className="col-lg-12">
                          <div className="offer_text">
                              <h4>
                                  Amazing discounts on top-quality Ebike! Shop now and save big. Limited time offer. <a href="">Buy now</a>
                              </h4>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
          {/*main-Header*/}
          <div className="main_header_nav">
              <div className="container">
                  <div className="row ">
                      <div className="col-lg-2 col-4">
                          <div className="logo_section">
                              <Link href="/" className="logo">
                                  <img src={logo} alt=""/>
                              </Link>
                          </div>
                      </div>
                      <div className="col-lg-8 col-2">
                          <div className="desk_top_menu">
                              <ul>
                                  <li><Link href="">Shop by brand</Link></li>
                                  <li><Link href="">Shop by Bike</Link></li>
                                  <li
                                    onMouseEnter={handleMouseEnter}
                                    onMouseLeave={handleMouseLeave}

                                    className="relative">
                                    <Link href="">Shop by Categories</Link>

                                    {isMegaMenuOpen && (
                                      <ul className="dropdown-menu">
                                        <li><Link href="/category/bike-accessories-1">Bike Accessories</Link></li>
                                        <li><Link href="/category/bike-protection-2">Bike Protection</Link></li>
                                        <li><Link href="/category/riding-gears-3">Riding Gears</Link></li>
                                        <li><Link href="/category/luggage-touring-setup-4">Luggage / Touring Setup</Link></li>
                                        <li><Link href="/category/performance-parts">Performance Parts</Link></li>
                                        <li><Link href="/category/lubrication-oil-6">Lubricantion</Link></li>
                                        </ul>
                                    )}
                                    </li>
                                  <li><Link href="/product">All Collection</Link></li>
                                  <li><Link href="/checkout/payment/success">Track Order</Link></li>
                              </ul>
                          </div>
                      </div>
                      <div className="col-lg-2 col-6">
                          <div className="action_area">
                              <ul>

                                  <li>
                                      <Link href=''>
                                          <span>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                 viewBox="0 0 20 20" fill="none">
                                                  <path
                                                      d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z"
                                                      stroke="#23272F" strokeWidth="2" strokeLinecap="round"
                                                      strokeLinejoin="round"/>
                                            </svg>
                                          </span>
                                      </Link>
                                  </li>
                                  {auth.user ? (
                                      <li>
                                          {/*<span className="mr-4">Hi, {auth.user.name}</span>*/}
                                          {/*<span className="mr-4">Hi, {auth.user.role}</span>*/}
                                          <Link
                                              href={route('user.logout')}
                                              method="post"
                                              as="button"

                                          >
                                              <span>
                                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                       fill="currentColor" className="bi bi-box-arrow-right"
                                                       viewBox="0 0 16 16">
                                                      <path fillRule="evenodd"
                                                            d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"/>
                                                      <path fillRule="evenodd"
                                                            d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"/>
                                                    </svg>
                                              </span>
                                          </Link>
                                      </li>
                                  ) : (
                                      <li>
                                          <Link href="/login" className="user_icon">
                                               <span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                     viewBox="0 0 20 20" fill="none">
                                                  <path
                                                      d="M16.6667 17.5V15.8333C16.6667 14.9493 16.3155 14.1014 15.6904 13.4763C15.0653 12.8512 14.2174 12.5 13.3334 12.5H6.66671C5.78265 12.5 4.93481 12.8512 4.30968 13.4763C3.68456 14.1014 3.33337 14.9493 3.33337 15.8333V17.5M13.3334 5.83333C13.3334 7.67428 11.841 9.16667 10 9.16667C8.15909 9.16667 6.66671 7.67428 6.66671 5.83333C6.66671 3.99238 8.15909 2.5 10 2.5C11.841 2.5 13.3334 3.99238 13.3334 5.83333Z"
                                                      stroke="#23272F" strokeWidth="2" strokeLinecap="round"
                                                      strokeLinejoin="round"/>
                                                </svg>
                                            </span>
                                          </Link>

                                      </li>
                                  )}

                                  {/* <li>
                                      <a href="">
                                          <span>
                                              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                   viewBox="0 0 20 20" fill="none">
                                                  <path
                                                      d="M10.5166 17.3417C10.2333 17.4417 9.76663 17.4417 9.48329 17.3417C7.06663 16.5167 1.66663 13.075 1.66663 7.24167C1.66663 4.66667 3.74163 2.58334 6.29996 2.58334C7.81663 2.58334 9.15829 3.31667 9.99996 4.45C10.8416 3.31667 12.1916 2.58334 13.7 2.58334C16.2583 2.58334 18.3333 4.66667 18.3333 7.24167C18.3333 13.075 12.9333 16.5167 10.5166 17.3417Z"
                                                      stroke="#23272F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                          </span>
                                      </a>
                                  </li> */}
                                  <li>
                                      <Link href="/cart" className="cart_icon">
                                          <span>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                 viewBox="0 0 20 20" fill="none">
                                              <g clipPath="url(#clip0_7_50)">
                                                <path
                                                    d="M0.833374 0.833336H4.16671L6.40004 11.9917C6.47624 12.3753 6.68496 12.72 6.98966 12.9653C7.29436 13.2105 7.67562 13.3408 8.06671 13.3333H16.1667C16.5578 13.3408 16.9391 13.2105 17.2438 12.9653C17.5484 12.72 17.7572 12.3753 17.8334 11.9917L19.1667 5H5.00004M8.33337 17.5C8.33337 17.9602 7.96028 18.3333 7.50004 18.3333C7.0398 18.3333 6.66671 17.9602 6.66671 17.5C6.66671 17.0398 7.0398 16.6667 7.50004 16.6667C7.96028 16.6667 8.33337 17.0398 8.33337 17.5ZM17.5 17.5C17.5 17.9602 17.1269 18.3333 16.6667 18.3333C16.2065 18.3333 15.8334 17.9602 15.8334 17.5C15.8334 17.0398 16.2065 16.6667 16.6667 16.6667C17.1269 16.6667 17.5 17.0398 17.5 17.5Z"
                                                    stroke="#23272F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                              </g>
                                              <defs>
                                                <clipPath id="clip0_7_50">
                                                  <rect width="20" height="20" fill="white"/>
                                                </clipPath>
                                              </defs>
                                            </svg>
                                          </span>
                                          {cartCount > 0 && (
                                                <span className="cart-count-badge">{cartCount}</span>
                                            )}
                                      </Link>
                                  </li>
                                  <li>
                                    <Link   onClick={() => setIsMobileMenuOpen(true)} className="mobile_menu_toggle">
                                        <span>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#23272F" className="bi bi-chevron-bar-contract" viewBox="0 0 16 16">
                                                <path fillRule="evenodd" d="M3.646 14.854a.5.5 0 0 0 .708 0L8 11.207l3.646 3.647a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 0 0 0 .708m0-13.708a.5.5 0 0 1 .708 0L8 4.793l3.646-3.647a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 0-.708M1 8a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 0 1h-13A.5.5 0 0 1 1 8"/>
                                            </svg>
                                        </span>
                                    </Link>
                                </li>
                              </ul>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>



      {isMobileMenuOpen && (
        <div className="mobile-menus">
            <span
            className="menus_close"
            onClick={() => setIsMobileMenuOpen(false)}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" className="bi bi-x-lg" viewBox="0 0 16 16">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
                </svg>
            {/* close svg */}
            </span>

            <div className="mobile_menu_wrapper">
            <ul>
                <li><Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link></li>
                <li><Link href="" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link></li>
                <li><Link href="" onClick={() => setIsMobileMenuOpen(false)}>Shop by brand</Link></li>
                <li><Link href="" onClick={() => setIsMobileMenuOpen(false)}>Shop by Bike</Link></li>
                <li><Link href="" onClick={() => setIsMobileMenuOpen(false)}>Shop by Categories</Link></li>
                <li><Link href="" onClick={() => setIsMobileMenuOpen(false)}>All Collection</Link></li>
                <li><Link href="" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</Link></li>
            </ul>
            </div>
        </div>
        )}



















      </>
  );
}
export default Header;
