import React from "react";
import BikeModelItem from "@/Components/public_site_components/BikeModelItem";
import { usePage, router } from "@inertiajs/react";
//import rc from "../../../../public/img/rc-bike.png";
import ap from "../../../../../public/img/ap.png";
import apet from "../../../../../public/img/ap-180.png";
import tvsraider from "../../../../../public/img/raidar.png";
import InnerHeader from "@/Components/small_component/InnerHeader.jsx";
import genImage from "../../../../../public/img/000000.png";
import "../../../../css/brand.css";
const Lubricantion = () => {
    return (
        <>
            <div className="bikePage py-5">
                <div className="content_section_header">
                    <div className="section_heading">
                        <InnerHeader highlight="Oil" title=" Lubricantion " />
                    </div>
                </div>
                <div className="inner_content_BM">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Engine Oil"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Chain Clean and Lube"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Helmet Cleaner"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="A to Z Spray"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Colour Spray"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Others"
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default Lubricantion;
