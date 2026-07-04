const BikeModelItem =({modelLink,modelImage,modelTitle})=>{
    return(
        <div className="wraper_model_card">
            <a href={modelLink}>
                <div className="model_card for_bike">
                   <div className="model_image">
                        <img src={modelImage} alt="Bike Model" className="img-fluid" />
                   </div>
                    <h5 className="model_name">{modelTitle}</h5>
                </div>
            </a>
        </div>
    )
}
export default BikeModelItem;
