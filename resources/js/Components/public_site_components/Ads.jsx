import { useEffect, useState } from "react";
import axios from "axios";
import AddsCard from "@/Components/small_component/AddsCard.jsx";
import plus from "../../../../public/img/plus.png";
import "../../../css/banner.css";
const Ads = () => {

    const [ads, setAds] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAdvertisement();
    }, []);

    const getAdvertisement = async () => {

        try {

            const response = await axios.get("/get/advertisement-banners");

            console.log(response.data); // API Response দেখার জন্য

            // যদি API array return করে
            if (Array.isArray(response.data)) {
                setAds(response.data);
            }
            // যদি {data:[...]} return করে
            else if (Array.isArray(response.data.data)) {
                setAds(response.data.data);
            }
            else {
                setAds([]);
            }

        } catch (error) {

            console.error(error);

            setAds([]);

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="adds_area">

            <div className="container">

                <div className="row">

                    {loading && (
                        <div className="col-12 text-center py-5">
                            <h5>Loading...</h5>
                        </div>
                    )}

                    {!loading && ads.length === 0 && (
                        <div className="col-12 text-center py-5">
                            <h5>No Advertisement Found.</h5>
                        </div>
                    )}

                    {!loading &&
                        ads.length > 0 &&
                        ads.map((item) => (

                            <div
                                className="col-lg-4 col-md-4 col-12"
                                key={item.id}
                            >
                                <AddsCard

                                    offerText={item.offer_text}

                                    image={`/${item.image}`}

                                    title={item.title}

                                    subtitle={item.subtitle}

                                    plusIcon={plus}

                                    link={item.youtube_url}

                                    videoLink={item.youtube_url}

                                />

                            </div>

                        ))}

                </div>

            </div>

        </div>

    );

};

export default Ads;
