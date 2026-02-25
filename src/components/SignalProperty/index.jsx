import React, { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs, Zoom } from 'swiper/modules';
import Explore from '../Explore';
import AdSection from '../AdSection';
import './signal-property.scss';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';
import 'swiper/css/zoom';
import { FaArrowRight, FaThumbsDown, FaThumbsUp } from 'react-icons/fa';
import { FaArrowLeft, FaHand } from 'react-icons/fa6';

export default function SignalProperty() {
    const [activeTab, setActiveTab] = useState('description');
    const [selectedPlan, setSelectedPlan] = useState('cad');
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [popupOpen, setPopupOpen] = useState(false);
    const [popupIndex, setPopupIndex] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const popupSwiperRef = useRef(null);
    const relatedSwiperRef = useRef(null);

    const images = [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
    ];

    const specifications = [
        { icon: '/images/width.png', label: 'Width', value: '27 ft' },
        { icon: '/images/depth.png', label: 'Depth', value: '47 ft' },
        { icon: '/images/map-navigation.png', label: ' Plot Area', value: '1100 Sqft' },
        { icon: '/images/floor.png', label: 'Floors', value: '4' },
        { icon: '/images/Area.png', label: 'Total Build-up Area', value: '55500Sqft' },
        { icon: '/images/accommodation.png', label: 'Building Type', value: 'Rental ' },
        { icon: '/images/skyline.png', label: 'Building Category', value: 'Apartment' },
        { icon: '/images/paint-palette.png', label: 'Style', value: 'Modern' },
        { icon: '/images/rupee.png', label: 'Cost', value: 'Moderate' },
        { icon: '/images/loan.png', label: 'Est. Construction Cost', value: '92-116 Lacs' },
    ];

    const keywords = [
        'Restaurant 3d Elevation', 'Restaurant Design', 'Restaurant Floor Plan',
        '22x50 House Plan', '22x50 Plot House Plan', '22x50 Modern House Plan',
        'House Plan For 22x50 Plot', '5500 Sqft House Design', '5 Storey House Plan',
        '5500 Sqft House Plan With Vastu Compliance', '5 Storey Residential Design'
    ];
    
    const reviews = [
        { rating: 5, name: "Rajesh Kumar", date: "January 15, 2026", text: "Excellent design! The CAD files were very detailed and my contractor had no issues understanding the plans. Highly recommended for anyone building a multi-floor property." },
        { rating: 4, name: "Priya Sharma", date: "December 28, 2025", text: "Good design with modern aesthetics. The premium plan was worth it for the structural drawings. Only suggestion would be to add more balcony space options." },
        { rating: 5, name: "Amit Patel", date: "December 10, 2025", text: "Modification support was excellent. Very professional team." },
        { rating: 3, name: "Neha Verma", date: "November 25, 2025", text: "Overall good, but delivery took slightly longer than expected." },
    ];
    
    const totalReviews = reviews.length;

    const averageRating =
        reviews.reduce((acc, item) => acc + item.rating, 0) / totalReviews;

    const ratingCount = [5, 4, 3, 2, 1].map(star => ({
        star,
        count: reviews.filter(r => r.rating === star).length
    }));
    const relatedProjects = [
        { id: 1, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80', dimension: '20 X 45 Ft', area: '900 Sqft', type: 'House', direction: 'West' },
        { id: 2, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80', dimension: '20 X 45 Ft', area: '900 Sqft', type: 'House', direction: 'West' },
        { id: 3, image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80', dimension: '20 X 45 Ft', area: '900 Sqft', type: 'House', direction: 'West' },
        { id: 4, image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80', dimension: '20 X 45 Ft', area: '900 Sqft', type: 'House', direction: 'West' },
        { id: 5, image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80', dimension: '22 X 50 Ft', area: '1100 Sqft', type: 'Villa', direction: 'East' },
    ];

    const openPopup = (index) => {
        setPopupIndex(index);
        setPopupOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closePopup = () => {
        setPopupOpen(false);
        document.body.style.overflow = '';
    };
    const [openFAQ, setOpenFAQ] = useState(0);
    return (
        <div className="property-detail">
            {/* ===== POPUP SLIDER ===== */}

            {popupOpen && (
                <div className="popup-overlay" onClick={closePopup}>
                    <div className="popup-inner" onClick={e => e.stopPropagation()}>
                        <button className="popup-close" onClick={closePopup}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                            </svg>
                        </button>
                        <Swiper
                            modules={[Navigation, Pagination, Zoom]}
                            navigation
                            pagination={{ clickable: true }}
                            zoom={{ maxRatio: 3 }}
                            initialSlide={popupIndex}
                            className="popup-swiper"
                        >
                            {images.map((img, index) => (
                                <SwiperSlide key={index}>
                                    <div className="swiper-zoom-container">
                                        <img src={img} alt={`Property ${index + 1}`} />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <p className="popup-hint">Double-click or pinch to zoom</p>
                    </div>
                </div>
            )}


            <div className="container">
                <div className="row">

                    <div className="breadcrumb-container">
                        <div className="container">
                            <nav className="breadcrumb">
                                <a href="/">Home</a> <span>/</span>
                                <a href="/designs">Premium Designs</a> <span>/</span>
                                <span>Modern 5-Floor Residential</span>
                            </nav>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="image-gallery">
                            {/* Thumbnails — vertical on the left */}
                            <Swiper
                                modules={[Thumbs]}
                                onSwiper={setThumbsSwiper}
                                direction="vertical"
                                spaceBetween={10}
                                slidesPerView={5}
                                watchSlidesProgress
                                className="thumbs-swiper"
                            >
                                {images.map((img, index) => (
                                    <SwiperSlide key={index}>
                                        <div className="thumb-image">
                                            <img src={img} alt={`Thumb ${index + 1}`} />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/* Main image swiper */}
                            <Swiper
                                modules={[Navigation, Pagination, Thumbs]}
                                navigation
                                pagination={{ clickable: true }}
                                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                                className="main-swiper"
                            >
                                {images.map((img, index) => (
                                    <SwiperSlide key={index}>
                                        <div
                                            className="main-image zoom-wrap"
                                            onClick={() => openPopup(index)}
                                        >
                                            <img src={img} alt={`Property ${index + 1}`} />

                                            {/* Zoom icon on hover */}
                                            <div className="zoom-overlay">
                                                <div className="zoom-icon">
                                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                                                        <circle cx="11" cy="11" r="8" stroke="white" strokeWidth="2" />
                                                        <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                                    </svg>
                                                </div>
                                            </div>

                                            <button
                                                className="flip-btn"
                                                onClick={e => {
                                                    e.stopPropagation();
                                                    // flip logic here
                                                }}
                                            >
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                    <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                                </svg>
                                                Flip Image
                                            </button>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>

                    <div className="col-lg-5">
                        <div className="property-info">
                            <h1 className="property-title">22X50 Plot House Plan - 5500 Sqft Modern Residential Design</h1>

                            <div className="rating-stock">
                                <div className="rating">
                                    <div className="stars">
                                        {[...Array(4)].map((_, i) => <span key={i} className="star filled">★</span>)}
                                        <span className="star">★</span>
                                    </div>
                                    <span className="review-count">(1491 reviews)</span>
                                </div>
                                <span className="stock-badge">✓ In Stock</span>
                            </div>
                            <p className="property-description">
                                Get a spacious 5 Floor House plan from ArchDesignPro! This plan is for a 22x50 plot and has a built-up area of 5500Sqft. It's easy on the budget and perfect for your dream home. Our readymade plans are designed to maximize space and comfort, with a focus on natural light and ventilation.
                            </p>
                            <div className="property-features">
                                <div className="feature">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="2" /></svg>
                                    <span>Plot: 22 × 50 ft</span>
                                </div>
                                <div className="feature">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="2" /></svg>
                                    <span>Area: 5500 Sqft</span>
                                </div>
                                <div className="feature">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 3h18v18H3z" stroke="currentColor" strokeWidth="2" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" stroke="currentColor" strokeWidth="2" /></svg>
                                    <span>Floors: 5</span>
                                </div>
                            </div>

                            <div className="pricing">
                                <div className="price-main">₹ 40-45 L</div>
                                <span className="save-badge">SAVE ₹400</span>
                            </div>

                            <div className="plan-selection">
                                <h3>Choose Your Plan:</h3>

                                <label className={`plan-option ${selectedPlan === 'cad' ? 'selected' : ''}`}>
                                    <input type="radio" name="plan" value="basic" onChange={() => setSelectedPlan('basic')} />
                                    <div className="plan-content">
                                        <div className="plan-header">
                                            <span className='circle-se'>
                                            </span>
                                            <span className="plan-name">Basic View Access <span className="plan-discount">80% Off</span></span>

                                            <span className="plan-price">₹800</span>
                                        </div>
                                        <p className="plan-desc">This Floor plan can be modified as per requirement for change in space elements like doors, windows and Room size etc taking into consideration technical aspects.</p>
                                    </div>
                                </label>

                                <label className="plan-option">
                                    <input type="radio" name="plan" value="cad" checked={selectedPlan === 'cad'} onChange={() => setSelectedPlan('cad')} />
                                    <div className="plan-content">
                                        <div className="plan-header">
                                            <span className='circle-se'>
                                            </span>
                                            <span className="plan-name">Design CAD File   <span className="plan-discount">60% Off</span></span>

                                            <span className="plan-price">₹7280</span>
                                        </div>
                                        <p className="plan-desc">Detail drawings can be purchased Like Door-Window, Staircase, Structure, Electrical & Plumbing etc for which is mandatory for any construction to be followed onsite.</p>
                                    </div>
                                </label>

                                <label className="plan-option">
                                    <input type="radio" name="plan" value="premium" onChange={() => setSelectedPlan('premium')} />
                                    <div className="plan-content">
                                        <div className="plan-header">
                                            <span className='circle-se'>
                                            </span>
                                            <span className="plan-name">Full Custom Premium <span className="plan-discount">50% Off</span></span>

                                            <span className="plan-price">₹1600</span>
                                        </div>
                                        <p className="plan-desc">CAD file of floor plan can be purchased with complete dimension and furniture layout, which can be modified by any Engineer or Architect for further changes.</p>
                                    </div>
                                </label>
                            </div>

                            <button className="consultation-btn">Get a Free Consultation</button>
                        </div>
                    </div>
                </div>

                {/* ===== TABS ===== */}
                <div className="tabs-section">
                    <div className="tabs">
                        {['description', 'floor', 'faqs', 'reviews'].map(tab => (
                            <button
                                key={tab}
                                className={`tab ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab === 'reviews' ? 'Reviews (47)' : tab === 'description' ? 'Product Description' : tab === 'floor' ? 'Floor Description' : 'FAQs'}
                            </button>
                        ))}
                    </div>

                    <div className="tab-content">
                        {activeTab === 'description' && (
                            <div className="description-content">
                                <div className="specifications">
                                    <h3>Product Specifications</h3>
                                    <div className="specs-grid">
                                        {specifications.map((spec, index) => (
                                            <div key={index} className="spec-card">
                                                <span className="spec-icon"><img src={spec.icon} alt={spec.label} /></span>
                                                <div>
                                                    <div className="spec-label">{spec.label}</div>
                                                    <div className="spec-value">{spec.value}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="keywords-section">
                                    <h3>Keywords</h3>
                                    <div className="keywords">
                                        {keywords.map((keyword, index) => (
                                            <span key={index} className="keyword">{keyword}</span>
                                        ))}
                                        <button className="read-more-btn">Read More</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'floor' && (
                            <div className="description-content">
                                <div className="specifications">
                                    <h3>Floor Description</h3>
                                    <div className="specs-grid">
                                        {[
                                            { icon: '/images/bedroom.png', label: '1 BHK', value: '-' },
                                            { icon: '/images/bedroom.png', label: '2 BHK', value: '5' },
                                            { icon: '/images/lift.png', label: 'Lift', value: '1' },
                                            { icon: '/images/wash.png', label: 'Wash Area', value: '5' },
                                            { icon: '/images/couch.png', label: 'Sit-out', value: '3' },
                                        ].map((item, index) => (
                                            <div key={index} className="spec-card">
                                                <span className="spec-icon">
                                                    <img src={item.icon} alt={item.label} />
                                                </span>
                                                <div>
                                                    <div className="spec-label">{item.label}</div>
                                                    <div className="spec-value">{item.value}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}



                        {activeTab === 'faqs' && (
                            <div className="description-content">
                                <div className="specifications">
                                    <h3>Frequently Asked Questions</h3>

                                    {[
                                        {
                                            q: "Do you provide face to face consultancy / meeting?",
                                            a: "Yes, we provide both online and offline consultation services. You can schedule a meeting with our architects at our office or opt for a video call consultation."
                                        },
                                        {
                                            q: "Do you provide site supervision?",
                                            a: "Yes, site supervision services are available as per selected plan."
                                        },
                                        {
                                            q: "How and when would you provide site supervision?",
                                            a: "Our team schedules visits based on construction milestones."
                                        },
                                        {
                                            q: "Why choose us?",
                                            a: "We provide architect-designed, vastu-compliant, and optimized space planning solutions."
                                        },
                                        {
                                            q: "How can you trust an online portal for architectural services?",
                                            a: "We have thousands of satisfied customers and verified client reviews."
                                        }
                                    ].map((faq, index) => (
                                        <div
                                            key={index}
                                            className="spec-card mx-3 d-block"
                                            style={{ cursor: 'pointer', marginBottom: '10px' }}
                                            onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                                        >
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <div className="spec-value">{faq.q}</div>
                                                <svg 
                                                    width="20" 
                                                    height="20" 
                                                    viewBox="0 0 24 24" 
                                                    fill="none"
                                                    style={{
                                                        transition: 'transform 0.3s ease',
                                                        transform: openFAQ === index ? 'rotate(180deg)' : 'rotate(0deg)',
                                                        flexShrink: 0,
                                                        marginLeft: '12px'
                                                    }}
                                                >
                                                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                            {openFAQ === index && (
                                                <div className="spec-label" style={{ marginTop: '10px' }}>
                                                    {faq.a}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}


                        {activeTab === 'reviews' && (
                            <div className="description-content">

                                {/* Rating Summary */}
                                <div className="specifications">
                                    <h3>Customer Reviews</h3>

                                    {/* Rating Summary */}
                                    <div className="review-summary mx-4">

                                        <div className="left">
                                            <div className="avg">{averageRating.toFixed(1)}</div>

                                            <div className="stars">
                                                {[...Array(5)].map((_, i) => (
                                                    <span key={i} className={i < Math.round(averageRating) ? "filled" : ""}>★</span>
                                                ))}
                                            </div>

                                            <p>Based on {totalReviews} reviews</p>
                                        </div>

                                        <div className="right mx-4">
                                            {ratingCount.map((item, i) => (
                                                <div key={i} className="bar-row">
                                                    <span>{item.star} star</span>

                                                    <div className="bar">
                                                        <div
                                                            className="fill"
                                                            style={{
                                                                width: `${(item.count / totalReviews) * 100}%`
                                                            }}
                                                        />
                                                    </div>

                                                    <span>{item.count}</span>
                                                </div>
                                            ))}
                                        </div>

                                    </div>

                                    {/* Review List */}
                                    <div className="review-list mx-4">
                                        {reviews.map((review, index) => (
                                            <div key={index} className="review-card">
                                                <strong>{review.name}</strong>
                                           

                                                <div className="stars small">
                                                    {[...Array(5)].map((_, i) => (
                                                        <span key={i} className={i < review.rating ? "filled" : ""}>★</span>
                                                    ))}     <div className="date">{review.date}</div>
                                                </div>

                                                <p>{review.text}</p>
                                                <div className='help-sec'>
                                                    <p> <FaThumbsUp/> 
                                                           Helpfil  <span>
                                                            (38) </span> </p>
                                                    </div>
                                        
                                            </div>
                                        ))}
                                    </div>


                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <Explore />
                <AdSection />
                {/* ===== RELATED PROJECTS — Swiper slider ===== */}
                <div className="related-projects">
                    <div className="section-header">
                        <h2>Related Projects</h2>
                        <div className="nav-buttons">
                            <button className="nav-btn prev" onClick={() => relatedSwiperRef.current?.slidePrev()}>
                                <FaArrowLeft />
                            </button>
                            <button className="nav-btn next" onClick={() => relatedSwiperRef.current?.slideNext()}>
                                <FaArrowRight />
                            </button>
                        </div>
                    </div>

                    <Swiper
                        onSwiper={(swiper) => { relatedSwiperRef.current = swiper; }}
                        spaceBetween={20}
                        slidesPerView={1}
                        breakpoints={{
                            576: { slidesPerView: 2 },
                            992: { slidesPerView: 3 },
                            1200: { slidesPerView: 4 },
                        }}
                        className="related-swiper"
                    >
                        {relatedProjects.map((project) => (
                            <SwiperSlide key={project.id}>
                                <div className="project-card">
                                    <div className="project-image">
                                        <img src={project.image} alt={`Project ${project.id}`} />
                                    </div>
                                    <div className="project-details">
                                        <div className="detail-row">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" /></svg>
                                            <span>Dimension</span><strong>{project.dimension}</strong>
                                        </div>
                                        <div className="detail-row">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="2" /></svg>
                                            <span>Plot Area:</span><strong>{project.area}</strong>
                                        </div>
                                        <div className="detail-row split">
                                            <div>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke="currentColor" strokeWidth="2" /></svg>
                                                <span>Type:</span><strong>{project.type}</strong>
                                            </div>
                                            <div>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" /></svg>
                                                <span>Direction:</span><strong>{project.direction}</strong>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

        </div>
    );
}