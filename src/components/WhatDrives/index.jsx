import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import './whatdrives.scss';

export default function WhatDrivesUs() {
    const values = [
        {
            id: 1,
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="2" fill="currentColor"/>
                </svg>
            ),
            title: 'Precision Design',
            description: 'Every blueprint is crafted with meticulous attention to detail and accuracy.'
        },
        {
            id: 2,
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            ),
            title: 'Client First',
            description: 'Your vision is our priority. We listen, understand, and deliver beyond expectations.'
        },
        {
            id: 3,
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            ),
            title: 'Innovation',
            description: 'Blending traditional architecture with modern technology and sustainable practices.'
        },
        {
            id: 4,
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <path d="M2 12h20" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" strokeWidth="2"/>
                </svg>
            ),
            title: 'Accessibility',
            description: 'Premium architectural designs made affordable for everyone across India.'
        }
    ];

    return (
        <section className="what-drives-us">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">What Drives Us</h2>
                    <p className="section-subtitle">
                        Our core values shape every design we create and every interaction we have.
                    </p>
                </div>

                {/* Responsive Swiper Slider */}
                <div className="values-slider">
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        slidesPerView={4}
                        spaceBetween={20}
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3500, disableOnInteraction: false }}
                        loop={true}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                                spaceBetween: 16,
                            },
                            576: {
                                slidesPerView: 2,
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
                            }
                        }}
                        className="values-swiper"
                    >
                        {values.map((value) => (
                            <SwiperSlide key={value.id}>
                                <div className="value-card">
                                    <div className="card-icon">
                                        {value.icon}
                                    </div>
                                    <h3 className="card-title">{value.title}</h3>
                                    <p className="card-description">{value.description}</p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}