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


      {/* Fixed Content Overlay */}
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-lg-5 col-md-5 col-sm-12">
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
          <div className="col-lg-7 col-md-7">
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
                  // style={{ backgroundImage: "url('/images/image-21173-8.webp')" }}
                  >
                    <img
                      src="/images/image-21173-8.webp"
                      alt="Slide 1"
                      className="slide-image"
                    />


                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div
                    className="slide-bg"

                  >

                    <img
                      src="/images/image-21173-11.webp"
                      alt="Slide 2"
                      className="slide-image"
                    />
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div
                    className="slide-bg"

                  // style={{ backgroundImage: "url('/images/image-21173-8.webp')" }}
                  >
                    <img src="/images/image-21173-8.webp" alt="Slide 3" className="slide-image" />
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}