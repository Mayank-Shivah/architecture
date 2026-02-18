import React, { useState, useRef, useEffect } from 'react';
import './why-choose.scss';

export default function WhyChoose() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const autoplayRef = useRef(null);

    const features = [
        {
            icon: '/images/certified.png',
            title: 'Certified Architects',
            description: 'Expertly designed by licensed architects'
        },
        {
            icon: '/images/check.png',
            title: 'Customizable Designs',
            description: 'Personalize any plan to suit your needs'
        },
        {
            icon: '/images/architect.png',
            title: 'Instant Download',
            description: 'Get your plans instantly in PDF & CAD formats'
        }
    ];

    const portfolioItems = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
            title: 'Modern',
            size: '40x50',
            area: '40x60',
            bedrooms: '4+ Bedrooms',
            reviews: '52 Reviews'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
            title: 'Contemporary',
            size: '45x55',
            area: '45x65',
            bedrooms: '3+ Bedrooms',
            reviews: '48 Reviews'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
            title: 'Villa',
            size: '50x60',
            area: '50x70',
            bedrooms: '5+ Bedrooms',
            reviews: '65 Reviews'
        }
    ];

    // Autoplay functionality
    useEffect(() => {
        if (!isPaused) {
            autoplayRef.current = setInterval(() => {
                setCurrentIndex((prevIndex) => 
                    prevIndex === portfolioItems.length - 1 ? 0 : prevIndex + 1
                );
            }, 4000);
        }

        return () => {
            if (autoplayRef.current) {
                clearInterval(autoplayRef.current);
            }
        };
    }, [isPaused, portfolioItems.length]);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === portfolioItems.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === 0 ? portfolioItems.length - 1 : prevIndex - 1
        );
    };

    return (
        <section className="why-choose-section">
            <div className="container">
                <div className="row align-items-center justify-content-between">
                    {/* Left Side - Text Content */}
                    <div className="col-lg-5">
                        <div className="content-wrapper">
                            <h2 className="section-title">Why Choose Us?</h2>
                            
                            <div className="features-list">
                                {features.map((feature, index) => (
                                   <div>
                                     <div key={index} className="feature-item">
                                        <div className="feature-icon">
                                            <img 
                                                src={feature.icon} 
                                                alt={feature.title}
                                                className="feature-icon-img"
                                            />
                                        </div>
                                        <div className="feature-content">
                                            <h3 className="feature-title">{feature.title}</h3>
                                            
                                        </div>

                                    </div>
                                    <p className="feature-description">{feature.description}</p>
                                    </div>
                                ))}
                            </div>

                            <button className="review-btn">
                                See Client Reviews
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Portfolio Slider */}
                    <div className="col-lg-6">
                        <div className="portfolio-slider-wrapper">
                     

                            <div 
                                className="portfolio-slider"
                                onMouseEnter={() => setIsPaused(true)}
                                onMouseLeave={() => setIsPaused(false)}
                            >
                                {portfolioItems.map((item, index) => (
                                    <div 
                                        key={item.id} 
                                        className={`portfolio-card ${index === currentIndex ? 'active' : ''} ${index < currentIndex ? 'prev' : ''} ${index > currentIndex ? 'next' : ''}`}
                                    >
                                        <div className="card-image">
                                            <img src={item.image} alt={item.title} />
                                            <div className="image-overlay">
                                                <button className="open-plan-btn">Open Plan</button>
                                            </div>
                                        </div>
                                        <div className="card-info">
                                            <div className="info-header">
                                                <h3 className="card-title">{item.title} |  <span className="card-size">{item.size}</span></h3>
                                               
                                                  <div className="rating-stars">
                                                {[...Array(5)].map((_, i) => (
                                                    <span key={i} className="star">★</span>
                                                ))}
                                            </div>
                                            </div>
                                            <div className="info-details">
                                              
                                             
                                                <p>
                                                    A spacious and well-balanced layout offering comfort, natural light, and efficient room planning—ideal for families.
                                                </p>
                                                   {/* <div className="detail-item">
                                                    <span className="detail-label">Reviews</span>
                                                    <span className="detail-value">{item.reviews}</span>
                                                </div> */}
                                            </div>
                                          
                                        </div>
                                    </div>
                                ))}
                            </div>

                      

                            {/* Slider Dots */}
                            <div className="slider-dots">
                                {portfolioItems.map((_, index) => (
                                    <button
                                        key={index}
                                        className={`dot ${index === currentIndex ? 'active' : ''}`}
                                        onClick={() => setCurrentIndex(index)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}