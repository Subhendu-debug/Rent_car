import React from 'react';
import './StatsCard.css';

const StatsCard = ({ icon, title, value, trend, trendValue }) => {
    return (
        <div className="stats-card">
            <div className="stats-header">
                <span className="stats-icon">{icon}</span>
                <h3 className="stats-title">{title}</h3>
            </div>
            <div className="stats-value">{value}</div>
            {trend && (
                <div className={`stats-trend ${trend > 0 ? 'positive' : 'negative'}`}>
                    <span>{trend > 0 ? '↑' : '↓'}</span>
                    <span>{Math.abs(trend)}% {trendValue}</span>
                </div>
            )}
        </div>
    );
};

export default StatsCard;
