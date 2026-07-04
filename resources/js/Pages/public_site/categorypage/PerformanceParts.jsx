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
const PerformanceParts = () => {
    return (
        <>
            <div className="bikePage py-5">
                <div className="content_section_header">
                    <div className="section_heading">
                        <InnerHeader highlight="Parts" title=" Performance  " />
                    </div>
                </div>
                <div className="inner_content_BM">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Performance Spark Plugs"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Performance Air Filter"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="ECU"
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
export default PerformanceParts;
