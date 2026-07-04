import React from "react";
import BikeModelItem from "@/Components/public_site_components/BikeModelItem";
import { usePage, router } from "@inertiajs/react";
//import rc from "../../../../public/img/rc-bike.png";
import ap from "../../../../public/img/ap.png";
import apet from "../../../../public/img/ap-180.png";
import tvsraider from "../../../../public/img/raidar.png";
import InnerHeader from "@/Components/small_component/InnerHeader.jsx";
import "../../../css/brand.css";
const BikeModel = () => {
    return (
        <>
            <div className="bikePage py-5">
                <div className="content_section_header">
                    <div className="section_heading">
                        <InnerHeader highlight="Models" title=" Bike" />
                    </div>
                </div>
                <div className="inner_content_BM">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={tvsraider}
                                    modelTitle="TVS Raider"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={ap}
                                    modelTitle="TVS RTR 160"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={apet}
                                    modelTitle="TVS APACHE 180"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={tvsraider}
                                    modelTitle="Model 1"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage="https://imgd.aeplcdn.com/664x374/n/cw/ec/1/versions/--all-black1745922412092.jpg?q=80"
                                    modelTitle="TVS Sport 100"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage="https://cdn1.smartprix.com/rx-iPrjrbuAh-w280-h280/tvs-apache-rtx-300.webp"
                                    modelTitle="TVS Apache RTX 300"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={tvsraider}
                                    modelTitle="Model 1"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={tvsraider}
                                    modelTitle="Model 1"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default BikeModel;
