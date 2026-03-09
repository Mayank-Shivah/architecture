import React, { useState, useMemo } from 'react';
import './property-listing.scss';
import PropertyTabs from '../PropertyTabs';
import PropertyFilters from '../PropertyFilters';
import PropertyList from '../PropertyList';
import useSaved from '../../hooks/useSaved';
import properties from '../../data/properties';

export default function PropertyListing() {
    const [activeTab, setActiveTab] = useState('All');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    const [sortBy, setSortBy] = useState('newest');
    const [sortOpen, setSortOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;
    const { savedIds, toggle: toggleSave } = useSaved();

    // Filters state
    const [filters, setFilters] = useState({
        builtUpArea: [],
        plotFacing: [],
        floors: []
    });

    // Sample property data
    const allProperties = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
            badge: 'Best Seller',
            badgeColor: 'green',
            title: 'Modern 5-Floor Commercial Building',
            plotSize: '41x64 ft',
            area: '2624 sq.ft',
            floors: 5,
            facing: 'East',
            reviews: 124,
            price: 2999,
            originalPrice: 3999,
            discount: '25% Off',
            type: 'Commercial',
            priceRange: 'Under ₹2,000',
            builtUpArea: '1000 - 5000 sq.ft',
            date: '2024-01-15'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
            badge: 'Premium',
            badgeColor: 'blue',
            title: 'Luxury Villa Design',
            plotSize: '50x70 ft',
            area: '3500 sq.ft',
            floors: 2,
            facing: 'North',
            reviews: 89,
            price: 4999,
            originalPrice: 6999,
            discount: '30% Off',
            type: 'Residential',
            priceRange: '₹2,000 - ₹5,000',
            builtUpArea: '1000 - 5000 sq.ft',
            date: '2024-02-20'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
            badge: 'Popular',
            badgeColor: 'green',
            title: 'Farmhouse Layout',
            plotSize: '60x80 ft',
            area: '4800 sq.ft',
            floors: 1,
            facing: 'South',
            reviews: 156,
            price: 5999,
            originalPrice: 7999,
            discount: '25% Off',
            type: 'Farmhouse',
            priceRange: '₹5,000 - ₹10,000',
            builtUpArea: '1000 - 5000 sq.ft',
            date: '2024-01-10'
        },
        {
            id: 4,
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
            title: 'Contemporary Home',
            plotSize: '40x60 ft',
            area: '2400 sq.ft',
            floors: 2,
            facing: 'West',
            reviews: 92,
            price: 3499,
            originalPrice: 4499,
            discount: '22% Off',
            type: 'Residential',
            priceRange: '₹2,000 - ₹5,000',
            builtUpArea: '1000 - 5000 sq.ft',
            date: '2024-03-05'
        },
        {
            id: 5,
            image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
            badge: 'Best Seller',
            badgeColor: 'green',
            title: 'School Building Design',
            plotSize: '80x100 ft',
            area: '8000 sq.ft',
            floors: 3,
            facing: 'East',
            reviews: 210,
            price: 8999,
            originalPrice: 11999,
            discount: '25% Off',
            type: 'Institutional',
            priceRange: 'Above ₹10,000',
            builtUpArea: '5000 - 10000 sq.ft',
            date: '2024-02-15'
        },
          {
            id: 6,
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
            badge: 'Best Seller',
            badgeColor: 'green',
            title: 'Modern 5-Floor Commercial Building',
            plotSize: '41x64 ft',
            area: '2624 sq.ft',
            floors: 5,
            facing: 'East',
            reviews: 124,
            price: 2999,
            originalPrice: 3999,
            discount: '25% Off',
            type: 'Commercial',
            priceRange: 'Under ₹2,000',
            builtUpArea: '1000 - 5000 sq.ft',
            date: '2024-01-15'
        },
        {
            id: 7,
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
            badge: 'Premium',
            badgeColor: 'blue',
            title: 'Luxury Villa Design',
            plotSize: '50x70 ft',
            area: '3500 sq.ft',
            floors: 2,
            facing: 'North',
            reviews: 89,
            price: 4999,
            originalPrice: 6999,
            discount: '30% Off',
            type: 'Residential',
            priceRange: '₹2,000 - ₹5,000',
            builtUpArea: '1000 - 5000 sq.ft',
            date: '2024-02-20'
        },
        {
            id: 8,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
            badge: 'Popular',
            badgeColor: 'green',
            title: 'Farmhouse Layout',
            plotSize: '60x80 ft',
            area: '4800 sq.ft',
            floors: 1,
            facing: 'South',
            reviews: 156,
            price: 5999,
            originalPrice: 7999,
            discount: '25% Off',
            type: 'Farmhouse',
            priceRange: '₹5,000 - ₹10,000',
            builtUpArea: '1000 - 5000 sq.ft',
            date: '2024-01-10'
        },
        {
            id: 9,
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
            title: 'Contemporary Home',
            plotSize: '40x60 ft',
            area: '2400 sq.ft',
            floors: 2,
            facing: 'West',
            reviews: 92,
            price: 3499,
            originalPrice: 4499,
            discount: '22% Off',
            type: 'Residential',
            priceRange: '₹2,000 - ₹5,000',
            builtUpArea: '1000 - 5000 sq.ft',
            date: '2024-03-05'
        },
        {
            id: 10,
            image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
            badge: 'Best Seller',
            badgeColor: 'green',
            title: 'School Building Design',
            plotSize: '80x100 ft',
            area: '8000 sq.ft',
            floors: 3,
            facing: 'East',
            reviews: 210,
            price: 8999,
            originalPrice: 11999,
            discount: '25% Off',
            type: 'Institutional',
            priceRange: 'Above ₹10,000',
            builtUpArea: '5000 - 10000 sq.ft',
            date: '2024-02-15'
        }
    ];

    // Filter handler
    const handleFilterChange = (category, value) => {
        setFilters(prev => {
            const current = prev[category];
            if (current.includes(value)) {
                return { ...prev, [category]: current.filter(v => v !== value) };
            } else {
                return { ...prev, [category]: [...current, value] };
            }
        });
        setCurrentPage(1);
    };

    // Filtered and sorted properties
    const filteredProperties = useMemo(() => {
        let filtered = properties;

        // Filter by tab
        if (activeTab === 'Saved') {
            filtered = filtered.filter(p => savedIds.includes(p.id));
        } else if (activeTab !== 'All') {
            filtered = filtered.filter(p => p.type === activeTab);
        }

        // Filter by built-up area
        if (filters.builtUpArea.length > 0) {
            filtered = filtered.filter(p => filters.builtUpArea.includes(p.builtUpArea));
        }

        // Filter by facing
        if (filters.plotFacing.length > 0) {
            filtered = filtered.filter(p => filters.plotFacing.includes(p.facing));
        }

        // Filter by floors
        if (filters.floors.length > 0) {
            const floorFilters = filters.floors.map(f => {
                if (f === '1 Floor') return 1;
                if (f === '2 Floors') return 2;
                if (f === '3 Floors') return 3;
                if (f === '4+ Floors') return 4;
                return null;
            });
            filtered = filtered.filter(p => {
                if (floorFilters.includes(4)) {
                    return floorFilters.includes(p.floors) || p.floors >= 4;
                }
                return floorFilters.includes(p.floors);
            });
        }

        // Sort
        if (sortBy === 'newest') {
            filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else if (sortBy === 'oldest') {
            filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
        } else if (sortBy === 'price-low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'area-small') {
            filtered.sort((a, b) => parseInt(a.area) - parseInt(b.area));
        } else if (sortBy === 'area-large') {
            filtered.sort((a, b) => parseInt(b.area) - parseInt(a.area));
        }

        return filtered;
    }, [filters, activeTab, sortBy, savedIds, allProperties]);

    // Pagination
    const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
    const paginatedProperties = filteredProperties.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const tabs = ['Saved', 'All', 'Residential', 'Commercial', 'Farmhouse', 'Institutional'];

    const sortOptions = [
        { value: 'newest', label: 'Newest First' },
        { value: 'oldest', label: 'Oldest First' },
        { value: 'price-low', label: 'Price: Low to High' },
        { value: 'price-high', label: 'Price: High to Low' },
        { value: 'area-small', label: 'Area: Small to Large' },
        { value: 'area-large', label: 'Area: Large to Small' }
    ];

    return (
        <section className="property-listing">
            <div className="container">
                <PropertyTabs
                    tabs={tabs}
                    activeTab={activeTab}
                    savedCount={savedIds.length}
                    onTabChange={tab => { setActiveTab(tab); setCurrentPage(1); }}
                />

                <div className="content-wrapper">
                    <PropertyFilters filters={filters} onFilterChange={handleFilterChange} />

                    <main className="main-content">
                        <div className="listing-header">
                            <p className="result-count">Showing {paginatedProperties.length} designs</p>
                            <div className="header-actions">
                                {/* Sort and view controls remain unchanged */}
                                <div className="sort-dropdown">
                                    <button
                                        className="sort-button"
                                        onClick={() => setSortOpen(!sortOpen)}
                                    >
                                        Sort by: {sortOptions.find(o => o.value === sortBy)?.label}
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                    {sortOpen && (
                                        <div className="sort-menu">
                                            {sortOptions.map(option => (
                                                <button
                                                    key={option.value}
                                                    className={`sort-option ${sortBy === option.value ? 'active' : ''}`}
                                                    onClick={() => {
                                                        setSortBy(option.value);
                                                        setSortOpen(false);
                                                    }}
                                                >
                                                    {option.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="view-toggle">
                                    <button
                                        className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                        onClick={() => setViewMode('grid')}
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                            <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2" />
                                            <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2" />
                                            <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2" />
                                            <rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2" />
                                        </svg>
                                    </button>
                                    <button
                                        className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                                        onClick={() => setViewMode('list')}
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                            <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2" />
                                            <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="2" />
                                            <line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="2" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <PropertyList
                            properties={paginatedProperties}
                            viewMode={viewMode}
                            savedIds={savedIds}
                            onToggleSave={toggleSave}
                        />

                        {totalPages > 1 && (
                            <div className="pagination">
                                <button
                                    className="page-btn"
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                >
                                    Previous
                                </button>

                                {[...Array(totalPages)].map((_, i) => (
                                    <button
                                        key={i}
                                        className={`page-number ${currentPage === i + 1 ? 'active' : ''}`}
                                        onClick={() => setCurrentPage(i + 1)}
                                    >
                                        {i + 1}
                                    </button>
                                ))}

                                <button
                                    className="page-btn"
                                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                    disabled={currentPage === totalPages}
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </section>
    );
}

