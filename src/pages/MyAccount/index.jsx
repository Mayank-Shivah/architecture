import React, { useState } from 'react';
import './style.scss';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import useSaved from '../../hooks/useSaved';
import properties from '../../data/properties';
import PropertyList from '../../components/PropertyList';

export default function MyAccount() {
    const [activeTab, setActiveTab] = useState('profile');
    const { savedIds, toggle } = useSaved();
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
        // Clear user session and redirect to login
        window.location.href = '/login';
    };

    return (
        <div className="myaccount-page">
            <Header />
            <main className="myaccount-main">
                <section className="myaccount-container">
                    <div className="container">
                        <div className="row align-items-start justify-content-between">
                            {/*  */}
                            <div className="col-lg-3">
                                {/* Sidebar */}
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
                            {/*  */}


                            <div className="col-lg-9">
                                {/* Content */}
                                <section className="myaccount-content">
                                    {activeTab === 'profile' && (
                                        <div className="content-section">
                                            <h2>My Profile</h2>
                                            <div className="profile-form">
                                                <div className="form-group">
                                                    <label>Full Name</label>
                                                    <input
                                                        type="text"
                                                        value={userInfo.name}
                                                        readOnly
                                                        className="form-control"
                                                    />
                                                </div>
                                                <div className="form-group">
                                                    <label>Email Address</label>
                                                    <input
                                                        type="email"
                                                        value={userInfo.email}
                                                        readOnly
                                                        className="form-control"
                                                    />
                                                </div>
                                                <div className="form-group">
                                                    <label>Phone Number</label>
                                                    <input
                                                        type="tel"
                                                        value={userInfo.phone}
                                                        readOnly
                                                        className="form-control"
                                                    />
                                                </div>
                                                <div className="form-group">
                                                    <label>Address</label>
                                                    <input
                                                        type="text"
                                                        value={userInfo.address}
                                                        readOnly
                                                        className="form-control"
                                                    />
                                                </div>
                                                <div className="form-row">
                                                    <div className="form-group">
                                                        <label>City</label>
                                                        <input
                                                            type="text"
                                                            value={userInfo.city}
                                                            readOnly
                                                            className="form-control"
                                                        />
                                                    </div>
                                                    <div className="form-group">
                                                        <label>State</label>
                                                        <input
                                                            type="text"
                                                            value={userInfo.state}
                                                            readOnly
                                                            className="form-control"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="form-actions">
                                                    <button className="btn-edit">Edit Profile</button>
                                                </div>
                                            </div>
                                        </div>
                                    )}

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
                                                    <p className="empty-state">No saved properties yet. Start exploring and save your favorites!</p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === 'inquiries' && (
                                        <div className="content-section">
                                            <h2>My Orders</h2>
                                            <div className="inquiries-list">
                                                {userInfo.inquiries > 0 ? (
                                                    <div className="inquiry-card">
                                                        <p>You have <span>
                                                            0</span>  active Oder</p>
                                                        {/* <button className="btn-view">View Inquiries</button> */}
                                                    </div>
                                                ) : (
                                                    <p className="empty-state">No Order yet.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </section>
                            </div>
                            {/*  */}
                        </div>



                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
