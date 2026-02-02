import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './AdminSidebar.css';

const AdminSidebar = () => {
    const location = useLocation();

    const navItems = [
        { path: '/admin', label: 'Dashboard', icon: '📊' },
        { path: '/admin/rentals', label: 'Rentals', icon: '🚗' },
        { path: '/admin/users', label: 'Users', icon: '👥' }
    ];

    return (
        <div className="admin-sidebar">
            <div className="sidebar-brand">
                <div className="brand-title">LuxeDrive</div>
                <div className="brand-subtitle">Admin Panel</div>
            </div>

            <nav className="sidebar-nav">
                {navItems.map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </Link>
                ))}
            </nav>
        </div>
    );
};

export default AdminSidebar;
