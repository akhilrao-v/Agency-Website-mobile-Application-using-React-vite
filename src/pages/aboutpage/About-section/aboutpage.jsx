import React from "react";
import './aboutpage.scss';
import CustomHeading from "../../../components/reusable/custom-heading";
import { expertise} from "../../../data/data"
import aboutImage from "../../../assets/about_1.jpg";
import ProgressBar from "../../../components/reusable/progress-bar";
function AboutSection() {
  return (
    <>
    <CustomHeading title="Our Expertise" />
    <div className="about-section">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h4>Company name</h4>
            {expertise.description}
          </div>
          <div className="col-md-4 middle">
            <img src={aboutImage} className="fluid" alt="" />
          </div>
          <div className="col-md-4 right">
            <h4>{expertise.heading}</h4>
            {/* expertize bar */}
            {expertise.skills.map((expert) => (
              <ProgressBar item={expert} />
            ))}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default AboutSection;
