import React from "react";
import CustomHeading from "../reusable/custom-heading";
import { funFacts} from '../../data/data';
import * as FaIcons from "react-icons/fa";
import "./achievements.scss";

function OurAchievements() {
  return (
    <div className="our-achivements py-5">
      <CustomHeading title="Our Achievements" />
      <div className="container">
        <div className="row my-3">
          {funFacts?.stats.map((item) => {
            const IconComponent = FaIcons[item.icon];
            return (
              <div className="d-flex col-md-3 align-items-center achievement-item">
                <div className="flex-shrink-0">
                  {IconComponent && <IconComponent size={40} />}
                </div>
                <div className="flex-grow-1 ms-3 item-text">
                  <h5>{item?.count}</h5>
                  <span>{item?.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default OurAchievements;
