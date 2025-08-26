import React, { useState } from "react";
import CustomHeading from "../../components/reusable/custom-heading";
import { ourWork} from '../../data/data'
import "./styles.scss";
import Testimonials from "../../components/testimonials";
import Footer from "../footer/footer";

function OurWorkSection() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <>
    <div className="our-work py-2">
      <CustomHeading title="Our Work" />
      <div className="container mt-5">
        <div className="work-grid">
          {ourWork.map((item, index) => (
            <div 
              key={item.id}
              className={`work-card ${hoveredCard === index ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card-image-container">
                <img src={item?.imageUrl} alt={`Project ${item.id}`} />
                <div className="card-overlay">
                  <div className="overlay-content">
                    <h3>Project {item.id}</h3>
                    <p>Digital Marketing Campaign</p>
                    <button className="view-project-btn">
                      View Project
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <Testimonials/>
    <br/>
    <br/>
    <Footer/>
    </>
  );
}

export default OurWorkSection;
