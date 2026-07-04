const InnerHeader = ({ title, highlight }) => {
    return (
        <>
            <div className="section_header">
                <div className="inner_section_header">
                    <div className="container">
                        <div className="wrap_container">
                            <div className="row">
                                <div className="col-lg-6">
                                    <div className="heading_of_section">
                                        <span>
                                            <h2>
                                                {title}{" "}
                                                    <span>
                                                        {highlight}
                                                    </span>
                                            </h2>
                                        </span>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                   
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
export default InnerHeader;