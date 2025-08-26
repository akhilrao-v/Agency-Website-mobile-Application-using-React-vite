import React from 'react'
import './footer.scss'
import { GrFacebookOption } from "react-icons/gr";
import { IoIosMail } from "react-icons/io";
import { RiInstagramFill } from "react-icons/ri";
import { RiWhatsappFill } from "react-icons/ri";
import { PiPhoneCallFill } from "react-icons/pi";

function Footer() {
  return (
    <div>
    <div className="content d-flex align-items-center bg-light">
      {/* <h2 class="text-center">Footer 1</h2> */}
    </div>
    
    <footer className="footer-20192">
      <div className="site-section">
        <div className="container">

          <div className="cta d-block d-md-flex align-items-center gap-5 px-5">
            <div>
              <h2 className="mb-0">Ready for a next project?</h2>
              <h3 className="text-dark">Let's get started!</h3>
            </div>
            <div className="ms-auto">
              <a href="#" className="button-contact">Contact us</a>
            </div>
          </div>
          <div className="row">

            <div className="col-sm">
              <a href="#" className="footer-logo">Company.</a>
              <p className="copyright">
                <small>&copy; 2025</small>
              </p>
            </div>
            {/* <div class="col-sm">
              <h3>Customers</h3>
              <ul class="list-unstyled links">
                <li><a href="#">Buyer</a></li>
                <li><a href="#">Supplier</a></li>
              </ul>
            </div> */}
            <div className="col-sm">
              <h3>Browse</h3>
              <ul className="list-unstyled links">
                <li><a href="#">About us</a></li>
                <li><a href="#">Our Work</a></li>
                <li><a href="#">Contact us</a></li>
              </ul>
            </div>
            <div className="col-sm">
              <h3>Further Information</h3>
              <ul className="list-unstyled links">
                <li><a href="#">Terms &amp; Conditions</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
            <div className="col-md-4">
              <h3>Follow us</h3>
              <ul className="list-unstyled social mt-3 ">
                <li><a href="#"><span><GrFacebookOption /></span></a></li>
                <li><a href="#"><span><IoIosMail /></span></a></li>
                <li><a href="#"><span><RiInstagramFill /></span></a></li>
                <li><a href="#"><span><RiWhatsappFill /></span></a></li>
                <li><a href="#"><span><PiPhoneCallFill /></span></a></li>
              </ul>
            </div>
            
          </div>
        </div>
      </div>
    </footer>
    
    
    
    
    </div>

  )
}

export default Footer