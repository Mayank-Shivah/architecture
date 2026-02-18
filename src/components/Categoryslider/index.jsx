import React, { useState, useRef, useEffect } from 'react';
import './category-slider.scss';

export default function CategorySlider() {
    const [currentIndex, setCurrentIndex] = useState(6); // Start from first real slide
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [translateX, setTranslateX] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const sliderRef = useRef(null);
    const autoplayRef = useRef(null);

    const categories = [
        {
            id: 1,
            icon: '/images/blueprint.png',
            title: 'House Design',
            count: '2,500+ Designs',
            color: '#10b981',
            bgGradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
        },
        {
            id: 2,
            icon: '/images/property.png',
            title: 'Apartment Design',
            count: '1,200+ Designs',
            color: '#3b82f6',
            bgGradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
        },
        {
            id: 3,
            icon: '/images/commercial.png',
            title: 'Commercial Design',
            count: '800+ Designs',
            color: '#8b5cf6',
            bgGradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
        },
        {
            id: 4,
            icon: '/images/industrial.png',
            title: 'Industrial Design',
            count: '350+ Designs',
            color: '#f97316',
            bgGradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
        },
        {
            id: 5,
            icon: '/images/warehouse.png',
            title: 'Warehouse Design',
            count: '200+ Designs',
            color: '#f59e0b',
            bgGradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
        },
        {
            id: 6,
            icon: '/images/store.png',
            title: 'Shop Design',
            count: '600+ Designs',
            color: '#ec4899',
            bgGradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)'
        }
    ];

    // Create infinite loop by duplicating slides
    const originalCategories = categories;
    const duplicatedCategories = [
        ...categories.slice(-6), // Last 6 slides at the beginning
        ...categories,           // Original slides
        ...categories.slice(0, 6) // First 6 slides at the end
    ];

    // Autoplay functionality
    useEffect(() => {
        if (!isPaused) {
            autoplayRef.current = setInterval(() => {
                nextSlide();
            }, 3500);
        }

        return () => {
            if (autoplayRef.current) {
                clearInterval(autoplayRef.current);
            }
        };
    }, [isPaused, currentIndex]);

    // Handle infinite loop transition
    useEffect(() => {
        if (currentIndex <= 0) {
            setTimeout(() => {
                setIsTransitioning(false);
                setCurrentIndex(originalCategories.length);
            }, 500);
            setTimeout(() => {
                setIsTransitioning(true);
            }, 550);
        } else if (currentIndex >= duplicatedCategories.length - 6) {
            setTimeout(() => {
                setIsTransitioning(false);
                setCurrentIndex(6);
            }, 500);
            setTimeout(() => {
                setIsTransitioning(true);
            }, 550);
        }
    }, [currentIndex, duplicatedCategories.length, originalCategories.length]);

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX - sliderRef.current.offsetLeft);
        setIsPaused(true);
    };

    const handleTouchStart = (e) => {
        setIsDragging(true);
        setStartX(e.touches[0].pageX - sliderRef.current.offsetLeft);
        setIsPaused(true);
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
        if (Math.abs(translateX) > 50) {
            if (translateX > 0) {
                prevSlide();
            } else {
                nextSlide();
            }
        }
        setTranslateX(0);
        
        setTimeout(() => {
            setIsPaused(false);
        }, 2000);
    };

    const handleTouchEnd = () => {
        setIsDragging(false);
        if (Math.abs(translateX) > 50) {
            if (translateX > 0) {
                prevSlide();
            } else {
                nextSlide();
            }
        }
        setTranslateX(0);
        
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
        <section className="category-slider-section">
            <div className="container">
               
                 <div className="title-wrapper mb-0">
                    <div className="line"></div>
                    <h2>Browse by Category</h2>
                    <div className="line"></div>

                </div>
 <div className="section-header">
                 
                    <p className="section-subtitle">Explore our diverse collection of architectural designs</p>
                </div>
                <div className="slider-wrapper">
                   

                    <div 
                        className="slider-container"
                        ref={sliderRef}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={() => {
                            if (isDragging) {
                                handleMouseUp();
                            }
                        }}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        onMouseEnter={() => setIsPaused(true)}
                    >
                        <div 
                            className="slider-track"
                            style={{
                                transform: `translateX(calc(-${currentIndex * 16.666}% + ${translateX}px))`,
                                transition: isTransitioning ? 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none'
                            }}
                        >
                            {duplicatedCategories.map((category, index) => (
                                <div key={`${category.id}-${index}`} className="category-card">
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
                        </div>
                    </div>

            
                </div>

                <div className="slider-dots">
                    {originalCategories.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${(currentIndex - 6) % originalCategories.length === index ? 'active' : ''}`}
                            onClick={() => {
                                setIsTransitioning(true);
                                setCurrentIndex(index + 6);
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