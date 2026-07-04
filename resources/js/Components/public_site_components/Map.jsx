import React from "react";
import { GoogleMap, LoadScript } from "@react-google-maps/api";
import { FaPhoneAlt } from "react-icons/fa";
const containerStyle = {
    width: "100%",
    height: "600px",
};

const center = {
    lat: 22.64952, // Example latitude (you can set your own)
    lng: 88.22845, // Example longitude
};

const Map = () => {
    const workingHours = [
        { day: "Monday", time: "10:45AM – 08:15PM" },
        { day: "Tuesday", time: "10:45AM – 08:15PM" },
        { day: "Wednesday", time: "10:45AM – 08:15PM" },
        { day: "Thursday", time: "CLOSED" },
        { day: "Friday", time: "10:45AM – 08:15PM" },
        { day: "Saturday", time: "10:45AM – 08:15PM"},
        { day: "Sunday", time: "10:45AM – 08:15PM" },
    ];
    return (
        <div style={{ position: "relative" }}>
            {/* Contact Card */}
            <div className="container" style={{  position: "absolute",left: 0,right: 0,top: 0,bottom: 0}}>
                <div
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "0px",
                        transform: "translateY(-50%)",
                        background: "#fff",
                        padding: "30px",
                        borderRadius: "12px",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                        zIndex: 10,
                        width: "300px",
                    }}
                >
                    <div className="contact-card">
                        <h2>Contact our Sales Department</h2>


                        <div className="phone-box">
                            <FaPhoneAlt className="phone-icon"/>
                            <span>+91 9239775565</span>
                        </div>

                        <div className="working-hours">
                            {workingHours.map((item, index) => (
                                <p key={index}>
                                    <strong>{item.day}:</strong> {item.time}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Google Map */}
            {/* <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
                <GoogleMap
                    mapContainerStyle={containerStyle}
                    center={center}
                    zoom={13}
                ></GoogleMap>
            </LoadScript> */}
           <div style={{ width: "100%", height: "550px" }}>
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.298852710991!2d88.2075158!3d22.6426435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f8810029081671%3A0xab81888beeeedd75!2sBiker%20Swag!5e0!3m2!1sen!2sin!4v1771999706299!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
            ></iframe>
            </div>
        </div>
    );
};

export default Map;
