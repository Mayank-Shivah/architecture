import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./style.scss";
import { FaCheck } from "react-icons/fa";

export default function HeroBanner() {
  return (
    <section className="hero-banner">
      {/* Background Slider */}
      <div className="hero-slider-bg">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          autoplay={{ delay: 4000 }}
          loop={true}
          pagination={{ clickable: true }}
          navigation={true}
          className="hero-swiper"
        >
          <SwiperSlide>
            <div
              className="slide-bg"
              style={{ backgroundImage: "url('/images/image-21173-8.webp')" }}
            ></div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="slide-bg"
              style={{ backgroundImage: "url('/images/image-21173-11.webp')" }}
            ></div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="slide-bg"
              style={{ backgroundImage: "url('/images/image-21173-8.webp')" }}
            ></div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Fixed Content Overlay */}
      <div className="container">
        <div className="row">
          <div className="col-lg-7 col-md-8 col-sm-12">
            <div className="hero-content-wrapper">
              <div className="hero-content">
                <h1>
                  Dream House Plans <br />
                  <span>Ready to Download</span>
                </h1>

                <p>Find and customize the perfect home design.</p>

                <div className="hero-buttons">
                  <button className="btn-primary custom-btn-width">
                    Browse Floor Plans
                  </button>
                  <button className="btn-outline custom-btn-width">
                    Create Your Own Plan
                  </button>
                </div>

                <div className="hero-features">
                  <p>
                    <span className="check">
                      <FaCheck />
                    </span>{" "}
                    5,000+ Architect-Designed Plans
                  </p>
                  <p>
                    <span className="check">
                      <FaCheck />
                    </span>{" "}
                    Instant Download
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}