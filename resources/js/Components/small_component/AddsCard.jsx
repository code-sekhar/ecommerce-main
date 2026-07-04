import React from "react";

const AddsCard = ({
                      offerText,
                      image,
                      title,
                      subtitle,
                      plusIcon,
                      link,
                      videoLink
                  }) => {
    const handleClick = (e) => {
        e.preventDefault();
        if (videoLink) {
            // YouTube লিংক নতুন ট্যাবে ওপেন করো
            window.open(videoLink, "_blank");
        }
    };

    return (
        <div
            className="adds_cards"
            onClick={handleClick}
            style={{ cursor: "pointer" }}
        >
            <div className="adds_card_content">
                <div className="content_images">
                    {offerText && (
                        <div className="add_offers">
                            <span>{offerText}</span>
                        </div>
                    )}

                    {image && <img src={image} alt={title} />}

                    <div className="card_img_title">
                        <div className="adds_wraps">
                            <h4>{title}</h4>
                            <h3>{subtitle}</h3>
                        </div>
                        {link && (
                            <a href={link} className="plus_area" onClick={(e) => e.stopPropagation()}>
                <span>
                  <img src={plusIcon} alt="plus" />
                </span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddsCard;
