import React from "react";
import BikeModelItem from "@/Components/public_site_components/BikeModelItem";
import { usePage, router } from "@inertiajs/react";
//import rc from "../../../../public/img/rc-bike.png";
import ap from "../../../../../public/img/ap.png";
import apet from "../../../../../public/img/ap-180.png";
import tvsraider from "../../../../../public/img/raidar.png";
import InnerHeader from "@/Components/small_component/InnerHeader.jsx";
import "../../../../css/brand.css";
import genImage from "../../../../../public/img/000000.png";
const BikeProtection = () => {
    return (
        <>
            <div className="bikePage py-5">
                <div className="content_section_header">
                    <div className="section_heading">
                        <InnerHeader highlight="Protection" title=" Bike  " />
                    </div>
                </div>
                <div className="inner_content_BM">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Crash Guards"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Saddle Stay"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Top Rack"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Radiator Grill"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Headlight Grill"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Engine Guard"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Side Stand Extender"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Handle Riser"
                                />
                            </div>

                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Frame Sliders"
                                />
                            </div>

                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Leaver Guard"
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
export default BikeProtection;
