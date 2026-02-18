import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "./category-slider.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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

  return (
    <section className="category-slider-section">
      <div className="container">
        <div className="title-wrapper">
          <div className="line"></div>
          <h2>Browse by Categorys</h2>
          <div className="line"></div>
        </div>

        <p className="section-subtitle">
          Explore our diverse collection of architectural designs
        </p>

        <div className="slider-wrapper">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={5}
            spaceBetween={20}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              576: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 18,
              },
              1200: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
              1400: {
                slidesPerView: 5,
                spaceBetween: 20,
              },
            }}
            className="category-swiper"
          >
            {categories.map((category) => (
              <SwiperSlide key={category.id}>
                <div className="category-card">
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
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
