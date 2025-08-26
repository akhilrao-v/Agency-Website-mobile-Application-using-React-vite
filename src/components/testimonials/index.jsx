import React from "react";
import CustomHeading from "../reusable/custom-heading";
import { testimonials } from "../../data/data";
import "./styles.scss";
function Testimonials() {
  return (
      <div>
      <CustomHeading title="Testimonials" />
      <div className="container mt-5">
        <div className="row my-3">
          {testimonials.map((item) => (
            <div className="col-md-4 testimonial-card">
              <center>
              <img src={item?.image} alt="" /> 
              <br />
              <br />
              <div className="my-2"><i>{item?.review}</i></div>
              </center>
              <br/>
              <p className="text-end">-- {item?.name}</p>
              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
