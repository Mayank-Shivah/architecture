import React from 'react';
import PropertyCard from '../PropertyCard';
import './property-list.scss';

export default function PropertyList({ properties, viewMode, savedIds, onToggleSave }) {
    if (properties.length === 0) {
        return <p className="empty-state">No properties found.</p>;
    }

    return (
        <div className={`properties-container ${viewMode}`}>
            {properties.map(property => (
                <PropertyCard
                    key={property.id}
                    property={property}
                    viewMode={viewMode}
                    isSaved={savedIds.includes(property.id)}
                    onToggleSave={onToggleSave}
                />
            ))}
        </div>
    );
}
