import React, { useEffect, useState } from 'react';
import CarCard from '../components/CarCard/CarCard';
import { cars } from '../data/cars';
import './Fleet.css';

const Fleet = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const categories = ['All', 'Sports', 'Luxury', 'Supercar', 'Electric'];

    const filteredCars = selectedCategory === 'All'
        ? cars
        : cars.filter(car => car.category === selectedCategory);

    return (
        <div className="fleet-page">
            <div className="fleet-header">
                <h1 className="fleet-title">Our <span className="highlight-text">Premium Fleet</span></h1>
                <p className="fleet-subtitle">
                    Choose from our exclusive collection of high-performance vehicles for your next journey.
                </p>
            </div>

            <div className="filter-controls">
                {categories.map(category => (
                    <button
                        key={category}
                        className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="fleet-grid">
                {filteredCars.map(car => (
                    <CarCard key={car.id} car={car} />
                ))}
            </div>
        </div>
    );
};

export default Fleet;
