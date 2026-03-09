import React from 'react';
import './property-tabs.scss';

export default function PropertyTabs({ tabs, activeTab, onTabChange, savedCount = 0 }) {
    return (
        <div className="tabs-wrapper">
            <div className="tabs">
                {tabs.map(tab => {
                    const label = tab === 'Saved' ? `Saved (${savedCount})` : tab;
                    return (
                        <button
                            key={tab}
                            className={`tab ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => onTabChange(tab)}
                        >
                            {label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
