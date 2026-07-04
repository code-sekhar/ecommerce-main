// Footer.js
import React from "react";
import { FaFacebookF, FaYoutube, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import logo from '../../../../public/img/logos.png';

import { Link } from '@inertiajs/react';
export default function Footer() {
    return (
        <footer style={{ backgroundColor: "#111", color: "#ccc", paddingTop: "40px" }}>
            <div className="">
                <div className="container">
                    <div className="row mb-4 align-items-center">
                        {/* Logo */}
                        <div className="col-lg-6">
                            <img src={logo} alt="Logo" style={{height: "60px"}}/>
                        </div>
                        {/* Email Subscribe */}
                        <div className="col-lg-6">
                            <div className="d-flex justify-content-md-end">
                                <div className="d-flex subscribe_wrapers">
                                    <input className="form-control"
                                           type="email"
                                           placeholder="Your email address"
                                           style={{backgroundColor: "#333", border: "none", color: "#fff"}}
                                    />
                                    <button
                                        style={{backgroundColor: "#d50000", border: "none", padding: "0 20px"}}
                                    >
                                        Subscribe
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                    <hr style={{borderColor: "#333"}}/>
                </div>


                <div className="container">
                    <div className="row mt-4">
                        {/* Company */}
                        <div className="col-md-3">
                            <h6 className="text-white mb-3">Company</h6>
                            <ul className="list-unstyled">

                                <li><Link href="#">Services</Link></li>
                                <li><Link href="#">FAQs</Link></li>
                                <li><Link href="#">Shipping Policy</Link></li>
                                <li><Link href="#">Return & Replacement</Link></li>

                            </ul>

                        </div>

                        {/* Quick Links */}
                        <div className="col-md-3">
                            <h6 className="text-white mb-3">Legal Links</h6>
                            <ul className="list-unstyled">
                                <li><Link href="/about-us">About Us</Link></li>
                                <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                                <li><Link href="/terms-conditions">Terms & Conditions</Link></li>
                                <li><Link href="/shipping-delivery-policy">Shipping Delivery Policy</Link></li>
                                <li><Link href="/refund-policy">Refund Policy</Link></li>
                            </ul>

                        </div>

                        {/* Our Brands */}
                        <div className="col-md-3">
                            <h6 className="text-white mb-3">Our Brands</h6>
                            <ul className="list-unstyled">
                                <li><a href="#">RYNOX</a></li>
                                <li><a href="#">MOTUL</a></li>
                                <li><a href="#">SMK</a></li>
                                <li><a href="#">Raida</a></li>
                                <li><a href="#">X-FLASH</a></li>
                                <li><a href="#">Solace</a></li>
                                <li><a href="#">Tarmac</a></li>
                            </ul>

                        </div>

                        {/* Our Address */}
                        <div className="col-md-3">
                            <div className="footer_columns">
                                <h6 className="text-white mb-3">Our Address</h6>
                                <p style={{fontSize: "14px"}}>
                                   <MdLocationOn/>  opposite HP Petrol Pump, Motijhil, Dakshin Jhapardah, Domjur, West Bengal 711405
                                </p>
                                {/* <p><MdLocationOn/> Kolkata 70001, Manchester, Kentucky 290 Road</p> */}
                                <p><MdEmail/> support@admin.com</p>
                                <p><MdPhone/> +91 9239775565</p>

                                <div className="d-flex gap-3 mt-3">
                                  <a href="https://www.facebook.com/share/14Vgv5kjeEg/" target="_blank" rel="noopener noreferrer"  className="text-light">
                                       <FaFacebookF/>
                                   </a>

                                    <a href="https://www.instagram.com/bikerswag_?utm_source=qr&igsh=MTRkdHpxMHRkNzdydw=="  className="text-light">
                                    <FaInstagram/>
                                    </a>
                                    <a href="https://www.youtube.com/@BikerSwag_in" className="text-light">
                                         <FaYoutube/>
                                    </a>


                                    <a href="https://wa.me/+919239775565" target="_blank" rel="noopener noreferrer" className="text-light">
                                        <FaWhatsapp />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/*<hr style={{borderColor: "#333"}}/>*/}

                <div className="footer_copy_rights">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-6">
                                <div className="copy_left_text">
                                    <p className="mb-0">
                                        © 2025 exemple.com. All rights reserved.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6 text-md-end">
                                <div className="copy_right_text">
                                    <a href="#" className="text-light me-3">Terms & Conditions</a>
                                    <a href="#" className="text-light">Privacy Notice</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <a href="https://wa.me/+919239775565" className="text-light" style={{position: "fixed", bottom: "20px", right: "20px", backgroundColor: "#25D366", padding: "10px", borderRadius: "50%", zIndex: 1000, fontSize: "44px"}}>
                <FaWhatsapp />
            </a>
        </footer>
    );
}
