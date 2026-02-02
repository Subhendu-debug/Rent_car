import React, { useState } from 'react';
import { getDailyRentals, getWeeklyRentals, getMonthlyRentals } from '../../data/rentals';
import './RentalChart.css';

const RentalChart = () => {
    const [period, setPeriod] = useState('daily');

    const getData = () => {
        switch (period) {
            case 'daily': return getDailyRentals();
            case 'weekly': return getWeeklyRentals();
            case 'monthly': return getMonthlyRentals();
            default: return getDailyRentals();
        }
    };

    const data = getData();
    const maxValue = Math.max(...data.map(d => d.count));

    const getLabel = (item) => {
        if (period === 'daily') return item.day;
        if (period === 'weekly') return item.week;
        return item.month;
    };

    return (
        <div className="rental-chart">
            <div className="chart-header">
                <h3 className="chart-title">Rental Trends</h3>
                <div className="period-tabs">
                    <button
                        className={`period-tab ${period === 'daily' ? 'active' : ''}`}
                        onClick={() => setPeriod('daily')}
                    >
                        Daily
                    </button>
                    <button
                        className={`period-tab ${period === 'weekly' ? 'active' : ''}`}
                        onClick={() => setPeriod('weekly')}
                    >
                        Weekly
                    </button>
                    <button
                        className={`period-tab ${period === 'monthly' ? 'active' : ''}`}
                        onClick={() => setPeriod('monthly')}
                    >
                        Monthly
                    </button>
                </div>
            </div>

            <div className="chart-container">
                {data.map((item, index) => (
                    <div key={index} className="chart-bar">
                        <div
                            className="bar"
                            style={{ height: `${(item.count / maxValue) * 100}%` }}
                        >
                            <span className="bar-value">{item.count}</span>
                        </div>
                        <span className="bar-label">{getLabel(item)}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RentalChart;
