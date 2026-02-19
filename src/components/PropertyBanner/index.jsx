import React from 'react';
import './property-banner.scss';

export default function PropertyBanner() {
    return (
        <section className="property-banner">
            {/* Background Image with Overlay */}
            <div className="banner-bg">
                <div className="overlay"></div>
            </div>

            {/* Content */}
            <div className="container">
                <div className="banner-content">
                    <h1 className="banner-title">
                        Explore Our <span className="highlight">Property</span> Collection
                    </h1>
                    <p className="banner-subtitle">
                        Discover thoughtfully designed residential and commercial properties curated to match your lifestyle, budget, and long-term goals.
                    </p>
                </div>
            </div>
        </section>
    );
}