import React from "react";
import "./services.scss";
import { services } from "../../data/data";
import * as FaIcons from "react-icons/fa";
import CustomHeading from "../../components/reusable/custom-heading";
// import Footer from "../footer/footer";

function OurServices() {
  return (
    <>
      <div>
        <CustomHeading title="Our Services" />
      </div>

      <div className="services-container">
        {services.list.map((service, index) => {
          const IconComponent = FaIcons[service.icon];
          return (
            <div key={index} className="service-card">
              <div className="card-icon">
                <IconComponent />
              </div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </div>
          );
        })}
      </div>
      
      {/* <Footer/> */}
    </>
  );
}

export default OurServices;
