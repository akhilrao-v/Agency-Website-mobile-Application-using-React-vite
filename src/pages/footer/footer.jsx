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
    <div class="content d-flex align-items-center bg-light">
      {/* <h2 class="text-center">Footer 1</h2> */}
    </div>
    
    <footer class="footer-20192">
      <div class="site-section">
        <div class="container">

          <div class="cta d-block d-md-flex align-items-center gap-5 px-5">
            <div>
              <h2 class="mb-0">Ready for a next project?</h2>
              <h3 class="text-dark">Let's get started!</h3>
            </div>
            <div class="ms-auto">
              <a href="#" class="button-contact">Contact us</a>
            </div>
          </div>
          <div class="row">

            <div class="col-sm">
              <a href="#" class="footer-logo">Company.</a>
              <p class="copyright">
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
            <div class="col-sm">
              <h3>Browse</h3>
              <ul class="list-unstyled links">
                <li><a href="#">About us</a></li>
                <li><a href="#">Our Work</a></li>
                <li><a href="#">Contact us</a></li>
              </ul>
            </div>
            <div class="col-sm">
              <h3>Further Information</h3>
              <ul class="list-unstyled links">
                <li><a href="#">Terms &amp; Conditions</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
            <div class="col-md-4">
              <h3>Follow us</h3>
              <ul class="list-unstyled social mt-3 ">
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