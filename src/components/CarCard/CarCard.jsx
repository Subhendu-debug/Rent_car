import React from 'react';
import { Link } from 'react-router-dom';
import './CarCard.css';

const CarCard = ({ car }) => {
    const { id, name, category, price, image, speed, transmission, seats } = car;

    return (
        <div className="car-card">
            <div className="card-image-wrapper">
                <img src={image} alt={name} className="card-image" />
            </div>
            <div className="card-content">
                <div className="card-header">
                    <div>
                        <h3 className="car-name">{name}</h3>
                        <span className="car-category">{category}</span>
                    </div>
                    <div className="car-price">
                        <span className="price-amount">${price}</span>
                        <span className="price-period">/day</span>
                    </div>
                </div>

                <div className="card-features">
                    <div className="feature">
                        <span>⚙️</span> {transmission}
                    </div>
                    <div className="feature">
                        <span>⚡</span> {speed}
                    </div>
                    <div className="feature">
                        <span>👤</span> {seats}
                    </div>
                </div>

                <div className="card-actions">
                    <Link to={`/car/${id}`} className="book-btn" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CarCard;
