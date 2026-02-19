import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './aboutdetails.scss';

export default function AboutDetails() {
    const images = [
        {
            id: 1,
            url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80',
            alt: 'Modern Kitchen Design'
        },
        {
            id: 2,
            url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
            alt: 'Living Room Interior'
        },
        {
            id: 3,
            url: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80',
            alt: 'Bedroom Design'
        },
        {
            id: 4,
            url: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
            alt: 'Bathroom Interior'
        }
    ];

    const badges = [
        { icon: '✓', text: 'Vastu Compliant' },
        { icon: '✓', text: 'Govt. Approved' },
        { icon: '✓', text: 'Pan-India Service' }
    ];

    return (
        <section className="about-us-section">
            <div className="container">
                <div className="row align-items-center">
                    
                    {/* Left Side - Text Content */}
                    <div className="col-lg-6 col-md-12">
                        <div className="about-content">
                            <h2 className="about-title">About Us</h2>
                            
                            <div className="about-text">
                                <p>
                                    Our story started with a simple goal—to make well-designed, functional, and beautiful homes accessible to everyone. With years of experience in real estate planning, architectural design, and construction consulting, we have helped hundreds of families turn their dream homes into reality. From carefully planned layouts to practical construction solutions, we focus on creating spaces that are comfortable, modern, and built to last.
                                </p>
                                
                                <p>
                                    We believe a home is more than just walls and roofs—it's where life happens. That's why our team of architects, engineers, and designers work closely with clients to understand their needs, preferences, and budget. Each project is handled with attention to detail, transparency, and a commitment to quality.
                                </p>
                            </div>

                            {/* Badge Pills */}
                            <div className="about-badges">
                                {badges.map((badge, index) => (
                                    <div key={index} className="badge-pill">
                                        <span className="badge-icon">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                                <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        </span>
                                        {badge.text}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Image Slider */}
                    <div className="col-lg-6 col-md-12">
                        <div className="about-slider-wrapper">
                            <Swiper
                                modules={[Navigation, Pagination, Autoplay]}
                                slidesPerView={1}
                                spaceBetween={20}
                                pagination={{ clickable: true }}
                                autoplay={{ delay: 3000, disableOnInteraction: false }}
                                loop={true}
                                className="about-swiper"
                            >
                                {images.map((image) => (
                                    <SwiperSlide key={image.id}>
                                        <div className="image-wrapper">
                                            <img src={image.url} alt={image.alt} />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/* Floating Badge */}
                            <div className="excellence-badge">
                                <div className="badge-icon-award">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor"/>
                                    </svg>
                                </div>
                                <div className="badge-text">
                                    <div className="badge-number">12+ Years</div>
                                    <div className="badge-label">Of Excellence</div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}