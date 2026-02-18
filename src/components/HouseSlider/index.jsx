import React, { useState, useRef, useEffect } from 'react';
import './house-slider.scss';

export default function HouseSlider() {
    const [currentIndex, setCurrentIndex] = useState(4); // Start from first real slide
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [translateX, setTranslateX] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const sliderRef = useRef(null);
    const autoplayRef = useRef(null);

    const houses = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
            title: 'Modern 3BHK',
            size: '30x50',
            price: '₹299',
            rating: 4
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
            title: 'Farmhouse 4BHK',
            size: '30x70',
            price: '₹349',
            rating: 4
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
            title: 'Duplex Villa',
            size: '30x50',
            price: '₹259',
            rating: 5
        },
        {
            id: 4,
            image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
            title: 'Contemporary Mansion',
            size: '40x60',
            price: '₹449',
            rating: 5
        }
    ];

    // Create infinite loop by duplicating slides
    const originalHouses = houses;
    const duplicatedHouses = [
        ...houses.slice(-4), // Last 4 slides at the beginning
        ...houses,           // Original slides
        ...houses.slice(0, 4) // First 4 slides at the end
    ];

    // Autoplay functionality
    useEffect(() => {
        if (!isPaused) {
            autoplayRef.current = setInterval(() => {
                nextSlide();
            }, 3000); // Change slide every 3 seconds
        }

        return () => {
            if (autoplayRef.current) {
                clearInterval(autoplayRef.current);
            }
        };
    }, [isPaused, currentIndex]);

    // Handle infinite loop transition
    useEffect(() => {
        if (currentIndex === 0) {
            // Jump to real last slide without transition
            setTimeout(() => {
                setIsTransitioning(false);
                setCurrentIndex(originalHouses.length);
            }, 500);
            setTimeout(() => {
                setIsTransitioning(true);
            }, 550);
        } else if (currentIndex === duplicatedHouses.length - 4) {
            // Jump to real first slide without transition
            setTimeout(() => {
                setIsTransitioning(false);
                setCurrentIndex(4);
            }, 500);
            setTimeout(() => {
                setIsTransitioning(true);
            }, 550);
        }
    }, [currentIndex, duplicatedHouses.length, originalHouses.length]);

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX - sliderRef.current.offsetLeft);
        setIsPaused(true); // Pause autoplay on interaction
    };

    const handleTouchStart = (e) => {
        setIsDragging(true);
        setStartX(e.touches[0].pageX - sliderRef.current.offsetLeft);
        setIsPaused(true); // Pause autoplay on interaction
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - sliderRef.current.offsetLeft;
        const walk = (x - startX) * 2;
        setTranslateX(walk);
    };

    const handleTouchMove = (e) => {
        if (!isDragging) return;
        const x = e.touches[0].pageX - sliderRef.current.offsetLeft;
        const walk = (x - startX) * 2;
        setTranslateX(walk);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        if (translateX > 100) {
            prevSlide();
        } else if (translateX < -100) {
            nextSlide();
        }
        setTranslateX(0);
        
        // Resume autoplay after 2 seconds
        setTimeout(() => {
            setIsPaused(false);
        }, 2000);
    };

    const handleTouchEnd = () => {
        setIsDragging(false);
        if (translateX > 100) {
            prevSlide();
        } else if (translateX < -100) {
            nextSlide();
        }
        setTranslateX(0);
        
        // Resume autoplay after 2 seconds
        setTimeout(() => {
            setIsPaused(false);
        }, 2000);
    };

    const nextSlide = () => {
        setIsTransitioning(true);
        setCurrentIndex((prevIndex) => prevIndex + 1);
    };

    const prevSlide = () => {
        setIsTransitioning(true);
        setCurrentIndex((prevIndex) => prevIndex - 1);
    };

    return (
        <section className="house-slider-section">
            <div className="container">
                <div className="slider-wrapper">
                    <button 
                        className="nav-btn prev-btn" 
                        onClick={prevSlide}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>

                    <div 
                        className="slider-container"
                        ref={sliderRef}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        onMouseEnter={() => setIsPaused(true)}                 
                    >
                        <div 
                            className="slider-track"
                            style={{
                                transform: `translateX(calc(-${currentIndex * 25}% + ${translateX}px))`,
                                transition: isTransitioning ? 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none'
                            }}
                        >
                            {duplicatedHouses.map((house, index) => (
                                <div key={`${house.id}-${index}`} className="house-card">
                                    <div className="card-image">
                                        <img src={house.image} alt={house.title} />
                                        <button className="wishlist-btn">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        </button>
                                    </div>
                                    <div className="card-content">
                                        <h3 className="house-title">{house.title} | {house.size}</h3>
                                        <div className="price-rating">
                                            <span className="price">{house.price}</span>
                                            <div className="rating">
                                                {[...Array(5)].map((_, i) => (
                                                    <span 
                                                        key={i} 
                                                        className={i < house.rating ? 'star filled' : 'star'}
                                                    >
                                                        ★
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <button className="open-plan-btn">
                                            Open Plan
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button 
                        className="nav-btn next-btn" 
                        onClick={nextSlide}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                </div>

                <div className="slider-dots">
                    {originalHouses.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${(currentIndex - 4) % originalHouses.length === index ? 'active' : ''}`}
                            onClick={() => {
                                setIsTransitioning(true);
                                setCurrentIndex(index + 4);
                                setIsPaused(true);
                                setTimeout(() => setIsPaused(false), 2000);
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}