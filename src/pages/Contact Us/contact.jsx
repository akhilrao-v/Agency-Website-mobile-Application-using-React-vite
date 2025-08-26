import React, { useEffect } from "react";
import './contact.scss';
import CustomHeading from "../../components/reusable/custom-heading";
import "./contact.js";

function ContactUs() {
  useEffect(() => {
    // Initialize form validation when component mounts
    const forms = document.querySelectorAll(".needs-validation");
    const result = document.getElementById("result");
    
    Array.prototype.slice.call(forms).forEach(function (form) {
      form.addEventListener(
        "submit",
        function (event) {
          if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
            form.querySelectorAll(":invalid")[0].focus();
          } else {
            const formData = new FormData(form);
            event.preventDefault();
            event.stopPropagation();
            const object = {};
            formData.forEach((value, key) => {
              object[key] = value;
            });
            const json = JSON.stringify(object);
            result.innerHTML = "Please wait...";
            result.className = "result-message loading";

            fetch("https://api.web3forms.com/submit", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
              },
              body: json
            })
              .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                  result.innerHTML = json.message;
                  result.className = "result-message success";
                } else {
                  console.log(response);
                  result.innerHTML = json.message;
                  result.className = "result-message error";
                }
              })
              .catch((error) => {
                console.log(error);
                result.innerHTML = "Something went wrong!";
                result.className = "result-message error";
              })
              .then(function () {
                form.reset();
                form.classList.remove("was-validated");
                setTimeout(() => {
                  result.style.display = "none";
                }, 5000);
              });
          }
          form.classList.add("was-validated");
        },
        false
      );
    });
  }, []);

  return (
    <div className="contact-container">
      <CustomHeading title="Contact Us" />
      <div className="container mx-auto">
        <div className="max-w-xl mx-auto my-10 contact-card">
          <div className="text-center contact-header">
            {/* <h1 className="my-3 text-3xl font-semibold">
              Contact Us
            </h1> */}
            <br/>
            <p>
              Fill up the form below to send us a message.
            </p>
          </div>
          <div className="m-7">
            <form
              action="https://api.web3forms.com/submit"
              method="POST"
              id="form"
              className="needs-validation"
              noValidate
            >
              <input
                type="hidden"
                name="access_key"
                value="ca93afae-0816-41b6-9275-ff359ab5f7eb"
              />
              <input
                type="hidden"
                name="subject"
                value="New Submission from Web3Forms"
              />
              <input
                type="checkbox"
                name="botcheck"
                id=""
                style={{display: "none"}}
              />

              <div className="flex mb-6 space-x-4">
                <div className="w-full md:w-1/2 form-group">
                  <label htmlFor="fname">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="first_name"
                    placeholder="John"
                    required
                    className="form-control"
                  />
                  <div className="empty-feedback invalid-feedback">
                    Please provide your first name.
                  </div>
                </div>
                <div className="w-full md:w-1/2 form-group">
                  <label
                    htmlFor="lname"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="last_name"
                    id="lname"
                    placeholder="Doe"
                    required
                    className="form-control"
                  />
                  <div className="empty-feedback invalid-feedback">
                    Please provide your last name.
                  </div>
                </div>
              </div>

              <div className="flex mb-6 space-x-4">
                <div className="w-full md:w-1/2 form-group">
                  <label
                    htmlFor="email"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="you@gmail.com"
                    required
                    className="form-control"
                  />
                  <div className="empty-feedback">
                    Please provide your email address.
                  </div>
                  <div className="invalid-feedback">
                    Please provide a valid email address.
                  </div>
                </div>

                <div className="w-full md:w-1/2 form-group">
                  <label
                    htmlFor="phone"
                  >
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    id="phone"
                    placeholder="+91 (555) 1234-567"
                    required
                    className="form-control"
                  />

                  <div className="empty-feedback invalid-feedback">
                    Please provide your phone number.
                  </div>
                </div>
              </div>
              <div className="mb-6 form-group">
                <label
                  htmlFor="message"
                >
                  Your Message
                </label>

                <textarea
                  rows="5"
                  name="message"
                  id="message"
                  placeholder="Your Message"
                  className="form-control"
                  required
                ></textarea>
                <div className="empty-feedback invalid-feedback">
                  Please enter your message.
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-center mb-6">
                <button
                  type="submit"
                  className="submit-btn"
                >
                  Send Message
                </button>
              </div>
              <p className="result-message" id="result"></p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
