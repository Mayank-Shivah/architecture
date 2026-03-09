import React, { useState } from 'react';
import './myaccount.scss';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import useSaved from '../../hooks/useSaved';
import properties from '../../data/properties';
import PropertyList from '../../components/PropertyList';
import { useNavigate } from 'react-router-dom';

// ── Mock Orders Data ──────────────────────────────────────────────────────────
const mockOrders = [
    {
        id: 'ORD-2024-001',
        propertyId: 1,
        propertyName: '22X50 Plot House Plan – 5500 Sqft Modern Residential Design',
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=80',
        package: 'Basic View Access',
        price: 800,
        originalPrice: 4000,
        discount: '80% Off',
        status: 'completed',
        purchaseDate: '2024-03-05',
        plot: '22 × 50 ft',
        area: '5500 Sqft',
        floors: 5,
        orderNumber: 'NST-800-2024',
        downloadAvailable: true,
    },
    {
        id: 'ORD-2024-002',
        propertyId: 2,
        propertyName: 'Contemporary Home – West Facing 2400 Sqft',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80',
        package: 'Design CAD File',
        price: 7280,
        originalPrice: 18200,
        discount: '60% Off',
        status: 'processing',
        purchaseDate: '2024-03-08',
        plot: '30 × 40 ft',
        area: '2400 Sqft',
        floors: 2,
        orderNumber: 'NST-728-2024',
        downloadAvailable: false,
    },
];

// ── Order Card Component ──────────────────────────────────────────────────────
function OrderCard({ order, onViewDetail }) {
    return (
        <div className="order-card">

            {/* Top Bar */}
            <div className="order-card-topbar">
                <div className="order-meta">
                    <span className="order-meta-item">
                        Order: <strong>{order.orderNumber}</strong>
                    </span>
                    <span className="order-meta-item">
                        Date:{' '}
                        <strong>
                            {new Date(order.purchaseDate).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                            })}
                        </strong>
                    </span>
                </div>
                <span className={`order-status order-status--${order.status}`}>
                    <span className="order-status-dot" />
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
            </div>

            {/* Body */}
            <div className="order-card-body">

                {/* Thumbnail */}
                <div className="order-card-image">
                    <img src={order.image} alt={order.propertyName} />
                </div>

                {/* Info */}
                <div className="order-card-info">
                    <h4 className="order-card-title">{order.propertyName}</h4>

                    <div className="order-card-badges">
                        <span className="order-badge order-badge--package">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="currentColor" strokeWidth="2" />
                            </svg>
                            {order.package}
                        </span>
                        <span className="order-badge order-badge--discount">{order.discount}</span>
                    </div>

                    <div className="order-card-specs">
                        <span className="order-spec-item">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" />
                            </svg>
                            {order.plot}
                        </span>
                        <span className="order-spec-item">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
                            </svg>
                            {order.area}
                        </span>
                        <span className="order-spec-item">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" />
                                <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="2" />
                            </svg>
                            {order.floors} Floor{order.floors > 1 ? 's' : ''}
                        </span>
                    </div>
                </div>

                {/* Price + Buttons */}
                <div className="order-card-actions">
                    <div className="order-card-price">
                        <span className="price-current">₹{order.price.toLocaleString()}</span>
                        <span className="price-original">₹{order.originalPrice.toLocaleString()}</span>
                    </div>

                    <div className="order-card-buttons">
                        {order.downloadAvailable ? (
                            <button className="btn-download">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="2" />
                                    <polyline points="7 10 12 15 17 10" stroke="currentColor" strokeWidth="2" />
                                    <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2" />
                                </svg>
                                Download
                            </button>
                        ) : (
                            <button className="btn-processing" disabled>
                                ⏳ Processing...
                            </button>
                        )}
                        <button
                            className="btn-view-detail"
                            onClick={() => onViewDetail(order.propertyId)}
                        >
                            View Details
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

// ── Main Page Component ───────────────────────────────────────────────────────
export default function MyAccount() {
    const [activeTab, setActiveTab] = useState('profile');
    const { savedIds, toggle } = useSaved();
    const navigate = useNavigate();

    const [userInfo] = useState({
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+91 1234567890',
        address: '123 Main Street, City, State 12345',
        city: 'Mumbai',
        state: 'Maharashtra',
        inquiries: 3,
    });

    const handleLogout = () => {
        window.location.href = '/login';
    };

    // Navigates to property detail page — adjust route to match your router setup
    const handleViewDetail = (propertyId) => {
        navigate(`/property/${propertyId}`);
    };

    const completedCount = mockOrders.filter(o => o.status === 'completed').length;
    const processingCount = mockOrders.filter(o => o.status === 'processing').length;

    return (
        <div className="myaccount-page">
            <Header />
            <main className="myaccount-main">
                <section className="myaccount-container">
                    <div className="container">
                        <div className="row align-items-start justify-content-between">

                            {/* ── Sidebar ── */}
                            <div className="col-lg-3">
                                <aside className="myaccount-sidebar">
                                    <div className="user-profile-card">
                                        <div className="user-avatar">
                                            <img
                                                src="https://ui-avatars.com/api/?name=John+Doe&background=4CAF50&color=fff"
                                                alt="User Avatar"
                                            />
                                        </div>
                                        <h3>{userInfo.name}</h3>
                                        <p className="user-phone">{userInfo.phone}</p>
                                    </div>

                                    <nav className="myaccount-nav">
                                        <button
                                            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('profile')}
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
                                                <path d="M6 20c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="2" />
                                            </svg>
                                            My Profile
                                        </button>

                                        <button
                                            className={`nav-item ${activeTab === 'properties' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('properties')}
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" />
                                                <polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" strokeWidth="2" />
                                            </svg>
                                            Saved Properties
                                        </button>

                                        <button
                                            className={`nav-item ${activeTab === 'inquiries' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('inquiries')}
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" />
                                            </svg>
                                            My Order
                                            {mockOrders.length > 0 && (
                                                <span className="nav-badge">{mockOrders.length}</span>
                                            )}
                                        </button>

                                        <button
                                            className="nav-item logout-btn"
                                            onClick={handleLogout}
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M10 3H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6m7-4l4-4m0 0l-4-4m4 4H7" stroke="currentColor" strokeWidth="2" />
                                            </svg>
                                            Logout
                                        </button>
                                    </nav>
                                </aside>
                            </div>

                            {/* ── Content ── */}
                            <div className="col-lg-9">
                                <section className="myaccount-content">

                                    {/* Profile Tab */}
                                    {activeTab === 'profile' && (
                                        <div className="content-section">
                                            <h2>My Profile</h2>
                                            <div className="profile-form">
                                                <div className="form-group">
                                                    <label>Full Name</label>
                                                    <input type="text" value={userInfo.name} readOnly className="form-control" />
                                                </div>
                                                <div className="form-group">
                                                    <label>Email Address</label>
                                                    <input type="email" value={userInfo.email} readOnly className="form-control" />
                                                </div>
                                                <div className="form-group">
                                                    <label>Phone Number</label>
                                                    <input type="tel" value={userInfo.phone} readOnly className="form-control" />
                                                </div>
                                                <div className="form-group">
                                                    <label>Address</label>
                                                    <input type="text" value={userInfo.address} readOnly className="form-control" />
                                                </div>
                                                <div className="form-row">
                                                    <div className="form-group">
                                                        <label>City</label>
                                                        <input type="text" value={userInfo.city} readOnly className="form-control" />
                                                    </div>
                                                    <div className="form-group">
                                                        <label>State</label>
                                                        <input type="text" value={userInfo.state} readOnly className="form-control" />
                                                    </div>
                                                </div>
                                                <div className="form-actions">
                                                    <button className="btn-edit">Edit Profile</button>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Saved Properties Tab */}
                                    {activeTab === 'properties' && (
                                        <div className="content-section">
                                            <h2>Saved Properties ({savedIds.length})</h2>
                                            <div className="properties-list">
                                                {savedIds.length > 0 ? (
                                                    <PropertyList
                                                        properties={properties.filter(p => savedIds.includes(p.id))}
                                                        viewMode="grid"
                                                        savedIds={savedIds}
                                                        onToggleSave={toggle}
                                                    />
                                                ) : (
                                                    <p className="empty-state">
                                                        No saved properties yet. Start exploring and save your favorites!
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* My Orders Tab */}
                                    {activeTab === 'inquiries' && (
                                        <div className="content-section">
                                            <h2>My Orders</h2>
                                            <div className="inquiries-list">
                                                {mockOrders.length > 0 ? (
                                                    <>
                                                        {/* Summary row */}
                                                        <div className="orders-summary">
                                                            <span className="orders-summary-total">
                                                                {mockOrders.length} Order{mockOrders.length !== 1 ? 's' : ''}
                                                            </span>
                                                            <div className="orders-summary-stats">
                                                                <span className="orders-stat orders-stat--completed">
                                                                    ✓ {completedCount} Completed
                                                                </span>
                                                                <span className="orders-stat orders-stat--processing">
                                                                    ⏳ {processingCount} Processing
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {/* Order cards */}
                                                        {mockOrders.map(order => (
                                                            <OrderCard
                                                                key={order.id}
                                                                order={order}
                                                                onViewDetail={handleViewDetail}
                                                            />
                                                        ))}
                                                    </>
                                                ) : (
                                                    <p className="empty-state">No Orders yet.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                </section>
                            </div>

                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}