import React from 'react';
import './property-card.scss';

export default function PropertyCard({ property, isSaved, onToggleSave }) {
    return (
        <div className="property-card">
            <div className="card-image">
                <img src={property.image} alt={property.title} />
                {property.badge && (
                    <span className={`badge ${property.badgeColor}`}>{property.badge}</span>
                )}
                <div className="card-actions">
                    <button className="action-btn wishlist" onClick={() => onToggleSave(property.id)}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path
                                d={
                                    isSaved
                                        ? "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                                        : "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                                }
                                stroke="currentColor"
                                strokeWidth="2"
                                fill={isSaved ? "currentColor" : "none"}
                            />
                        </svg>
                    </button>
                    <button className="action-btn view">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="card-content">
                <div className="card-header">
                    <div className="rating">
                        <span className="star">★</span>
                        <span className="review-count">({property.reviews} reviews)</span>
                    </div>
                    {property.discount && (
                        <span className="discount-badge">{property.discount}</span>
                    )}
                </div>
                <h3 className="card-title">{property.title}</h3>
                <div className="card-details">
                      <span className="detail-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                            <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                        {property.facing} Facing
                    </span>
                    <span className="detail-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                        {property.area}
                    </span>
                </div>
                <div className="card-details">
                    <span className="detail-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                        {property.floors} Floors
                    </span>
                </div>
                <div className="card-footer">
                    <div className="price-wrapper">
                        <span className="price">₹{property.price.toLocaleString()}</span>
                        <span className="original-price">₹{property.originalPrice.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
