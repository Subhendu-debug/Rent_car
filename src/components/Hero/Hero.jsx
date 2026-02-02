import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="hero parallax-container">
            <div
                className="hero-visual parallax-bg"
                style={{ transform: `translateY(${scrollY * 0.5}px)` }}
            >
                <div className="hero-car"></div>
            </div>
            <div className="hero-content">
                <h1 className="hero-title blur-to-focus">
                    Drive the <span className="highlight">Extraordinary</span>
                </h1>
                <p className="hero-subtitle fade-in-up-scale stagger-1">
                    Experience the thrill of the open road with our premium selection of luxury and sports cars. Unmatched performance, unforgettable journeys.
                </p>
                <Link to="/fleet" className="hero-cta fade-in-up-scale stagger-2">
                    Explore Fleet
                </Link>
            </div>
        </section>
    );
};

export default Hero;
