import React from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import "./style.scss";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row justify-content-between">

          {/* COLUMN 1 */}
          <div className="col-lg-3 col-md-6 footer-col">
            <div className="footer-logo mb-3">
              <a href="#" >
                <img src="./images/logobgremove.png" alt="Logo" />
              </a>

            </div>

            <h6 className="mb-0 news-heading">Subscribe Our Newsletter</h6>

            <div className="newsletter">
              <input type="email" placeholder="Your Email..." />
              <button>➤</button>
            </div>
          </div>

          {/* COLUMN 2 */}
          <div className="col-lg-2 col-md-6 footer-col">
            <h6>Quick Link</h6>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#properties">Properties</a></li>
              <li><a href="#blogs">Blogs</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div className="col-lg-2 col-md-6 footer-col">
            <h6>Our Solutions</h6>
            <ul>
              <li><a href="#privacy-policy">Privacy Policy</a></li>
              <li><a href="#terms-conditions">Terms & Conditions</a></li>

            </ul>
          </div>

          {/* COLUMN 4 */}
          <div className="col-lg-3 col-md-6 footer-col">
            <h6>Contact Us</h6>

            <div className="contact-item">
              <a href="mailto:info@example.com">
                <FaEnvelope />
                <div>
                  <strong>Mail Us:</strong>
                  <p>Info@Example.Com</p>
                </div>
              </a>
            </div>

            <div className="contact-item">
              <a href="">
                <FaMapMarkerAlt />
                <div>
                  <strong>Address :</strong>
                  <p>4517 Washington Ave. <br />Newyork 39495</p>
                </div>
              </a>
            </div>

            <div className="contact-item">
              <a href="tel:+1234567890">      <FaPhoneAlt />
                <div>
                  <strong>Phone:</strong>
                  <p>0123 4567 890</p>
                </div>
              </a>
            </div>
          </div>

        </div>

        <hr />

        <div className="footer-bottom d-flex justify-content-between align-items-center flex-wrap">
          <p>Copyright © 2026 The MD Corporation. All Rights Reserved</p>

          <div className="social-icons">
            <a href="#facebook"><img src="./images/facebook-icon.png" alt="Facebook" /></a>
            <a href="#instagram"><img src="./images/instagram-icon.png" alt="Instagram" /></a>
            <a href="#linkedin"><img src="./images/linkedin.png" alt="LinkedIn" /></a>


          </div>
        </div>
      </div>
    </footer>
  );
}
