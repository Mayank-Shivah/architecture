import React from 'react';
import './aboutbanner.scss';

export default function AboutBanner() {
    return (
        <section className="about-banner">
            {/* Background Image with Overlay */}
         

            {/* Content */}
            <div className="container">
                <div className="banner-content">
                    {/* Trust Badge */}
                    <div className="trust-badge">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Trusted By 50,000+ Homeowners
                    </div>

                    {/* Main Heading */}
                    <h1 className="banner-title">
                        Building Dreams, <span className="highlight">One Design at a Time</span>
                    </h1>

                    {/* Description */}
                    <p className="banner-description">
                        India's most trusted architectural design platform. We transform your vision into professionally crafted blueprints that bring your dream home to life.
                    </p>

                    {/* CTA Buttons */}
                    <div className="banner-buttons">
                        <button className="btn-primary">Explore Designs</button>
                        <button className="btn-secondary">Contact Us</button>
                    </div>
                </div>
            </div>
        </section>
    );
}