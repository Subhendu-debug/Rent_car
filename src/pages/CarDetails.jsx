import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { cars } from '../data/cars';
import './CarDetails.css';

const CarDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const car = cars.find(c => c.id === parseInt(id));
    const [formData, setFormData] = useState({
        pickupDate: '',
        returnDate: '',
        location: ''
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!car) {
        return <div className="details-container">Car not found</div>;
    }

    const handleBooking = (e) => {
        e.preventDefault();
        alert(`Booking confirmed for ${car.name}! We'll contact you shortly.`);
        navigate('/');
    };

    return (
        <div className="details-container">
            <div className="details-wrapper">
                <div className="car-showcase">
                    <img src={car.image} alt={car.name} className="main-image" />

                    <div className="car-specs-grid">
                        <div className="spec-item">
                            <span className="spec-label">Top Speed</span>
                            <span className="spec-value">{car.speed}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-label">Transmission</span>
                            <span className="spec-value">{car.transmission}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-label">Seats</span>
                            <span className="spec-value">{car.seats}</span>
                        </div>
                    </div>
                </div>

                <div className="booking-section">
                    <div className="details-header">
                        <h1 className="details-title">{car.name}</h1>
                        <div className="details-price">${car.price}<span style={{ fontSize: '1rem', color: '#888', fontWeight: 400 }}>/day</span></div>
                    </div>

                    <form className="booking-form" onSubmit={handleBooking}>
                        <h3>Book this Car</h3>

                        <div className="form-group">
                            <label>Pick-up Location</label>
                            <select required>
                                <option value="">Select Location</option>
                                <option value="lax">Los Angeles (LAX)</option>
                                <option value="jfk">New York (JFK)</option>
                                <option value="mia">Miami (MIA)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Pick-up Date</label>
                            <input type="date" required />
                        </div>

                        <div className="form-group">
                            <label>Return Date</label>
                            <input type="date" required />
                        </div>

                        <button type="submit" className="submit-btn">
                            Reserve Now
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CarDetails;
