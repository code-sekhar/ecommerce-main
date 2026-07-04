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
const RidingGears = () => {
    return (
        <>
            <div className="bikePage py-5">
                <div className="content_section_header">
                    <div className="section_heading">
                        <InnerHeader highlight="Gears" title=" Riding " />
                    </div>
                </div>
                <div className="inner_content_BM">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Helmets"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Jackets"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Pants"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Gloves"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Boots"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Balaclaava / Bandanas"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Jeusy"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Rain Suits"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Tharmals"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Baselayers"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Kney & Elbow Guards"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Combinations"
                                />
                            </div>
                            <div className="col-lg-3">
                                <BikeModelItem
                                    modelLink="#"
                                    modelImage={genImage}
                                    modelTitle="Volging Setups"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default RidingGears;
