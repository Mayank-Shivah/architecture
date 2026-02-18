import React from "react";
import Slider from "react-slick";
import "./category-slider.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function CategorySlider() {
  const categories = [
    {
      id: 1,
      icon: "/images/blueprint.png",
      title: "House Design",
      count: "2,500+ Designs",
      bgGradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    },
    {
      id: 2,
      icon: "/images/property.png",
      title: "Apartment Design",
      count: "1,200+ Designs",
      bgGradient: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
    },
    {
      id: 3,
      icon: "/images/commercial.png",
      title: "Commercial Design",
      count: "800+ Designs",
      bgGradient: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
    },
    {
      id: 4,
      icon: "/images/industrial.png",
      title: "Industrial Design",
      count: "350+ Designs",
      bgGradient: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
    },
    {
      id: 5,
      icon: "/images/warehouse.png",
      title: "Warehouse Design",
      count: "200+ Designs",
      bgGradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    },
    {
      id: 6,
      icon: "/images/store.png",
      title: "Shop Design",
      count: "600+ Designs",
      bgGradient: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
    },
  ];

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 600,
    slidesToShow: 5,
    slidesToScroll: 1,
    swipe: true,
    touchMove: true,
    cssEase: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",

    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="category-slider-section">
      <div className="container">
        <div className="title-wrapper mb-0 ">
          <div className="line"></div>
          <h2>Browse by Category</h2>
          <div className="line"></div>
        </div>

        <div className="section-header">
          <p className="section-subtitle">
            Explore our diverse collection of architectural designs
          </p>
        </div>

        <div className="slider-wrapper">
          <Slider {...settings} className="slider-container">
            {categories.map((category) => (
              <div key={category.id} className="category-card">
                <div
                  className="icon-wrapper"
                  style={{ background: category.bgGradient }}
                >
                  <img
                    src={category.icon}
                    alt={category.title}
                    className="category-icon-img"
                  />
                </div>
                <h3 className="category-title">{category.title}</h3>
                <p className="category-count">{category.count}</p>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
