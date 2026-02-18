import React, { useState, useEffect, useRef } from 'react';
import './review.scss';

export default function ReviewSlider() {
    const [currentReview, setCurrentReview] = useState(0);
    const [popupOpen, setPopupOpen] = useState(false);
    const [selectedReview, setSelectedReview] = useState(null);
    const [isPaused, setIsPaused] = useState(false);
    const autoplayRef = useRef(null);

    const reviews = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&q=80',
            name: 'Michael & Sarah',
            rating: 5,
            shortText: '"Perfect house plan design & quick delivery! Highly recommended."',
            fullText: 'We were looking for the perfect house plan for over a year. When we found this platform, everything changed. The design was exactly what we envisioned — modern, spacious, and practical. The delivery was incredibly quick, and the team was responsive throughout. The architect was professional and understood our needs immediately. We highly recommend this to anyone looking for quality home plans!',
            date: 'October 2025',
            plan: 'Modern 3BHK - 30x50'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
            name: 'Rahul & Priya',
            rating: 5,
            shortText: '"Amazing experience! The plans were detailed and exactly as promised."',
            fullText: 'The house plan we received was incredibly detailed. Every corner was thought through. The team made sure we were satisfied before final delivery. What stood out was the customization option — we could tweak the layout to fit our plot size perfectly. The CAD files were ready to use with our local contractor immediately. Absolutely worth every penny!',
            date: 'September 2025',
            plan: 'Duplex Villa - 40x60'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
            name: 'Anita Sharma',
            rating: 5,
            shortText: '"Exceptional service! Got my dream home plan within 24 hours."',
            fullText: 'I was skeptical at first, but the results blew me away. Within 24 hours, I had a complete set of architectural drawings for my dream home. The design team incorporated all my requirements — a large kitchen, open living space, and a garden-facing bedroom. The instant download feature saved so much time. I\'ll definitely come back for my next project!',
            date: 'August 2025',
            plan: 'Contemporary Mansion - 50x70'
        }
    ];

    // Autoplay
    useEffect(() => {
        if (!isPaused) {
            autoplayRef.current = setInterval(() => {
                setCurrentReview((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
            }, 4000);
        }
        return () => clearInterval(autoplayRef.current);
    }, [isPaused, reviews.length]);

    const openPopup = (review) => {
        setSelectedReview(review);
        setPopupOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closePopup = () => {
        setPopupOpen(false);
        setSelectedReview(null);
        document.body.style.overflow = '';
    };

    const review = reviews[currentReview];

    return (
        <>
            <section className="cta-banner">
                <div className="container">
                    <div className="row align-items-center">

                        {/* Left - Review Slider */}
                        <div className="col-lg-5 col-md-12">
                            <div
                                className="review-slider"
                                onMouseEnter={() => setIsPaused(true)}
                                onMouseLeave={() => setIsPaused(false)}
                            >
                                <div className="review-card" key={review.id}>
                                    <div className="review-inner">
                                        <img
                                            src={review.image}
                                            alt={review.name}
                                            className="reviewer-img"
                                        />
                                        <div className="review-text-block">
                                            <p className="review-text">
                                                <span className="quote-mark">"</span>
                                                {review.shortText.replace(/"/g, '')}
                                                <span className="quote-mark">"</span>  <button
                                                className="read-more-btn"
                                                onClick={() => openPopup(review)}
                                            >
                                                Read More
                                            </button>
                                            </p>
                                            <span className="reviewer-name">— {review.name}</span>
                                           
                                        </div>
                                    </div>

                                    {/* Dots */}
                                    <div className="review-dots">
                                        {reviews.map((_, i) => (
                                            <button
                                                key={i}
                                                className={`dot ${i === currentReview ? 'active' : ''}`}
                                                onClick={() => setCurrentReview(i)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Trust Badges */}
                            <div className="trust-badges">
                                <div className="payment-logos">
                                    <span className="visa">VISA</span>
                                    <span className="mc">●● MC</span>
                                    <span className="vpa">VPA</span>
                                </div>
                                <div className="divider-v"></div>
                                <span className="badge-text">Trusted Architects</span>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="col-lg-1 d-none d-lg-flex justify-content-center">
                            <div className="section-divider"></div>
                        </div>

                        {/* Right - CTA */}
                        <div className="col-lg-6 col-md-12">
                            <div className="cta-content">
                                <h2 className="cta-title">Can't Find Exactly What You Need?</h2>
                                <p className="cta-subtitle">Let our AI design your dream home.</p>
                                <button className="ai-btn">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                    Get Started with AI Design
                                </button>

                                {/* Security Badges */}
                                <div className="security-badges">
                                    <div className="sec-badge">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        Secure Payment
                                    </div>
                                    <div className="sec-badge">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        Trusted
                                    </div>
                                    <div className="sec-badge">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                                        Instant Connect
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Review Popup Modal */}
            {popupOpen && selectedReview && (
                <div className="review-popup-overlay" onClick={closePopup}>
                    <div className="review-popup" onClick={(e) => e.stopPropagation()}>
                        <button className="popup-close" onClick={closePopup}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                            </svg>
                        </button>

                        <div className="popup-header">
                            <img src={selectedReview.image} alt={selectedReview.name} className="popup-img" />
                            <div className="popup-meta">
                                <h3 className="popup-name">{selectedReview.name}</h3>
                                <div className="popup-stars">
                                    {[...Array(selectedReview.rating)].map((_, i) => (
                                        <span key={i} className="star">★</span>
                                    ))}
                                </div>
                                <span className="popup-plan">{selectedReview.plan}</span>
                                <span className="popup-date">{selectedReview.date}</span>
                            </div>
                        </div>

                        <div className="popup-body">
                         
                            <p className="popup-review-text">{selectedReview.fullText}</p>
                        </div>

                        <div className="popup-footer">
                            <div className="verified-badge">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                Verified Purchase
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}