import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "./house-slider.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HouseSlider() {
  const houses = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      title: "Modern 3BHK",
      size: "30x50",
      price: "₹299",
      rating: 4,
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      title: "Farmhouse 4BHK",
      size: "30x70",
      price: "₹349",
      rating: 4,
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      title: "Duplex Villa",
      size: "30x50",
      price: "₹259",
      rating: 5,
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
      title: "Contemporary Mansion",
      size: "40x60",
      price: "₹449",
      rating: 5,
    },
     {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
      title: "Contemporary Mansion",
      size: "40x60",
      price: "₹449",
      rating: 5,
    },
  ];

  return (
    <section className="house-slider-section">
      <div className="container">
        <div className="slider-wrapper">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={4}
            spaceBetween={20}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              480: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 16,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 18,
              },
              1400: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
            className="house-swiper"
          >
            {houses.map((house) => (
              <SwiperSlide key={house.id}>
                <div className="house-card">
                  <div className="card-image">
                    <img src={house.image} alt={house.title} />
                  </div>

                  <div className="card-content">
                    <h3 className="house-title">
                      {house.title} | {house.size}
                    </h3>

                    <div className="price-rating">
                      <span className="price">{house.price}</span>

                      <div className="rating">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={i < house.rating ? "star filled" : "star"}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>

                    <button className="open-plan-btn">
                      Open Plan →
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
