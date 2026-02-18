import React from "react";
import Slider from "react-slick";
import "./house-slider.scss";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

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

const settings = {
  dots: true,
  arrows: false,
  infinite: true,
  speed: 600,
  slidesToShow: 4,
  slidesToScroll: 1,

  // ✅ AUTOPLAY SETTINGS
  autoplay: true,
  autoplaySpeed: 3000,   // 3 seconds
  pauseOnHover: true,
  pauseOnFocus: true,

  swipe: true,
  draggable: true,
  touchMove: true,

  responsive: [
    {
      breakpoint: 1200,
      settings: { slidesToShow: 3 },
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 2 },
    },
    {
      breakpoint: 480,
      settings: { slidesToShow: 1 },
    },
  ],
};

  return (
    <section className="house-slider-section">
      <div className="container">
        <div className="slider-wrapper">

          {/* ✅ Replace your custom track with Slider */}
          <Slider {...settings}>
            {houses.map((house) => (
              <div key={house.id}>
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
              </div>
            ))}
          </Slider>

        </div>
      </div>
    </section>
  );
}
