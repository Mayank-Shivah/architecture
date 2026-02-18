import React from 'react';
import './adsection.scss';

export default function ServicesSection() {

    return (
        <section className="services-section">
            <div className="container">
                <div className="services-wrapper">
                    <h2 className="services-main-title">Everything You Need At One Place</h2>

                    <div className="row g-4 services-add-section">

                        {/* Card 1 - Buy & Sell Plot */}
                        <div className="col-lg-3 col-md-6">
                            <div className="service-card green">
                                <div className='icon-text-box'>
                                    <div className="card-icon green-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor" />
                                        </svg>
                                    </div>
                                    <h3 className="card-title">Buy &amp; Sell Plot</h3>
                                </div>

                                <ul className="card-features">
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Easy Registration On Plot
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Geo Location-Based Plot Search
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Thousands Of Verified Sellers
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        6+ Cities Available
                                    </li>
                                </ul>
                                <div className="card-footer">
                                    <span className="powered-by">Powered by</span>
                                    <span className="powered-name">PlotKhareedo</span>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 - Turnkey Construction */}
                        <div className="col-lg-3 col-md-6">
                            <div className="service-card blue">
                                 <div className="icon-text-box">
                                     <div className="card-icon blue-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <rect x="9" y="12" width="6" height="9" rx="1" stroke="currentColor" strokeWidth="2" />
                                    </svg>
                                </div>
                                <h3 className="card-title">Turnkey Construction</h3>
                                    </div>
                               
                                <ul className="card-features">
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        100% Quality Assurance
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Safe Money Transaction Model
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Assured Quality Controls
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Track Progress On App
                                    </li>
                                </ul>
                                <div className="card-footer">
                                    <span className="powered-by">Powered by</span>
                                    <span className="powered-name">Masons &amp; Mortar</span>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 - Contractors & Labors */}
                        <div className="col-lg-3 col-md-6">
                            <div className="service-card orange">
                                <div className="icon-text-box">
                                       <div className="card-icon orange-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="card-title">Contractors &amp; Labors</h3>
                                    </div>
                             
                                <ul className="card-features">
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        1 Lacs+ Verified Contractors
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        List Your Project In Few Clicks
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Easy Chat System To Connect
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Hire Contractor For Free
                                    </li>
                                </ul>
                                <div className="card-footer">
                                    <span className="powered-by">Powered by</span>
                                    <span className="powered-name">YellowCap</span>
                                </div>
                            </div>
                        </div>

                        {/* Card 4 - Home Loan */}
                        <div className="col-lg-3 col-md-6">
                            <div className="service-card yellow">
                                <div className="icon-text-box">
                                        <div className="card-icon yellow-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M3 22V8l9-6 9 6v14M9 22V12h6v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M12 2L2 9h20L12 2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="card-title">Home Loan</h3>
                                    </div>
                            
                                <ul className="card-features">
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Attractive Interest Rates
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Quick And Hassle-Free Approval
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Flexible Repayment Options
                                    </li>
                                    <li>
                                        <svg className="check-icon" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        Minimal Documentation
                                    </li>
                                </ul>
                                <div className="card-footer">
                                    <span className="powered-by">Powered by</span>
                                    <span className="powered-name">HDFC Bank</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}