import React, { useEffect } from 'react';
import Hero from '../components/Hero/Hero';
import CarCard from '../components/CarCard/CarCard';
import { cars } from '../data/cars';
import './Home.css';

const Home = () => {
    const featuredCars = cars.slice(0, 3);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, { threshold: 0.1 });

        const elements = document.querySelectorAll('.scroll-reveal');
        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="home-container">
            <Hero />
            <section className="featured-section">
                <h2 className="section-title scroll-reveal">
                    Featured <span className="highlight-text">Fleet</span>
                </h2>
                <div className="featured-grid">
                    {featuredCars.map((car, index) => (
                        <div key={car.id} className="scroll-reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                            <CarCard car={car} />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
