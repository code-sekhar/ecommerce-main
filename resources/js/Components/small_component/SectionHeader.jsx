import leftIcon from '../../../../public/img/right.png';
import rightIcon from '../../../../public/img/left.png';

const SectionHeader=({ title, highlight, onLeftClick, onRightClick })=>{
    return(
        <>
        <div className="section_header">
            <div className="inner_section_header">
                <div className="container">
                    <div className="wrap_container">
                        <div className="row">
                            <div className="col-lg-6 col-8">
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
                            <div className="col-lg-6  col-4">
                                <div className="slider_controller">
                                    <div className="controll">
                                        <button className="left_slide_btn" onClick={onLeftClick}>
                                            <span>
                                                <img src={leftIcon} alt=""/>
                                            </span>
                                        </button>
                                        <button className="right_slide_btn" onClick={onRightClick}>
                                             <span>
                                                <img src={rightIcon} alt=""/>
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
}
export default SectionHeader;
