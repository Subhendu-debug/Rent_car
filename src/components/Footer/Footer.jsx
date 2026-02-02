import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h4>LuxeDrive</h4>
                    <p>Premium car rental service for creating unforgettable journeys.</p>
                </div>
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul className="footer-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/fleet">Fleet</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/terms">Terms & Conditions</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Contact</h4>
                    <ul className="footer-links">
                        <li>+1 (555) 123-4567</li>
                        <li>hello@luxedrive.com</li>
                        <li>123 Luxury Lane, Beverly Hills, CA</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} LuxeDrive. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
