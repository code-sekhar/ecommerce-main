import { FaTruck, FaUndo, FaLock, FaHeadphones } from "react-icons/fa";
const features = [
    {
        icon: <FaTruck />,
        title: "Secure Delivery",
        subtitle: ""
    },
    {
        icon: <FaUndo />,
        title: "Genuine Product",
        subtitle: ""
    },
    {
        icon: <FaLock />,
        title: "100% Secure Payments",
        subtitle: ""
    },
    {
        icon: <FaHeadphones />,
        title: "Help Center",
        subtitle: "10:45AM – 08:15PM"
    }
];
const HelpDesk=()=>{
    return(
      <>
      <div className="help_desk_section">
          <div className="container">
              <div className="row service-features">
                  {features.map((item, index) => (
                      <div key={index}
                          md={3}
                          sm={6}
                          xs={12}
                          className="d-flex align-items-center feature-box col"
                      >
                          <div className="icon">{item.icon}</div>
                          <div className="text ms-3">
                              <h6 className="mb-1">{item.title}</h6>
                              <small>{item.subtitle}</small>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </div>
      </>
    );
}
export default HelpDesk;
