import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        setShowUserMenu(false);
        navigate('/');
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <Link to="/" className="logo">LuxeDrive</Link>

            <ul className="nav-links">
                <li><Link to="/" className="nav-link">Home</Link></li>
                <li><Link to="/fleet" className="nav-link">Fleet</Link></li>
                <li><Link to="/about" className="nav-link">About</Link></li>
                {isAdmin() && <li><Link to="/admin" className="nav-link">Admin</Link></li>}
            </ul>

            <div className="nav-actions">
                {user ? (
                    <div className="user-menu">
                        <button
                            className="user-btn"
                            onClick={() => setShowUserMenu(!showUserMenu)}
                        >
                            <span className="user-icon">👤</span>
                            <span className="user-name">{user.name}</span>
                        </button>
                        {showUserMenu && (
                            <div className="user-dropdown">
                                <div className="user-info">
                                    <div className="user-info-name">{user.name}</div>
                                    <div className="user-info-email">{user.email}</div>
                                </div>
                                <button className="logout-btn" onClick={handleLogout}>
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        <Link to="/login" className="nav-link-btn">Login</Link>
                        <Link to="/register" className="nav-cta">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
