import React from 'react';
import './cta-build-banner.scss';

export default function CtaBuildBanner() {
    return (
        <section className="cta-build-banner">
         

            {/* Content */}
            <div className="container">
                <div className="cta-content">
                    <h2 className="cta-title">Ready to Build Your Dream?</h2>
                    <p className="cta-subtitle">
                        Join thousands of happy homeowners who trusted us with their architectural journey.
                    </p>

                    <div className="cta-buttons">
                        <button className="btn-primary">Schedule Consultation</button>
                        <button className="btn-secondary">Contact Us</button>
                    </div>
                </div>
            </div>
        </section>
    );
}