import React from 'react';
import './property-filters.scss';

export default function PropertyFilters({ filters, onFilterChange }) {
    return (
        <aside className="sidebar">
            {/* Built Up Area */}
            <div className="filter-group">
                <h3 className="filter-title">Built Up Area</h3>
                {['Under 1000 sq.ft', '1000 - 5000 sq.ft', '5000 - 10000 sq.ft', 'Above 10,000 sq.ft'].map(range => (
                    <label key={range} className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={filters.builtUpArea.includes(range)}
                            onChange={() => onFilterChange('builtUpArea', range)}
                        />
                        <span className="checkmark"></span>
                        {range}
                    </label>
                ))}
            </div>

            {/* Plot Facing */}
            <div className="filter-group">
                <h3 className="filter-title">Plot Facing</h3>
                {['East', 'West', 'North', 'South'].map(facing => (
                    <label key={facing} className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={filters.plotFacing.includes(facing)}
                            onChange={() => onFilterChange('plotFacing', facing)}
                        />
                        <span className="checkmark"></span>
                        {facing}
                    </label>
                ))}
            </div>

            {/* Number of Floors */}
            <div className="filter-group">
                <h3 className="filter-title">Number of Floors</h3>
                {['1 Floor', '2 Floors', '3 Floors', '4+ Floors'].map(floor => (
                    <label key={floor} className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={filters.floors.includes(floor)}
                            onChange={() => onFilterChange('floors', floor)}
                        />
                        <span className="checkmark"></span>
                        {floor}
                    </label>
                ))}
            </div>
        </aside>
    );
}
