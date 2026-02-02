import React, { useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import RentalsTable from '../../components/admin/RentalsTable';
import { rentals, getPaymentMethodBreakdown } from '../../data/rentals';
import './AdminLayout.css';

const AdminRentals = () => {
    const [filter, setFilter] = useState('All');

    const filteredRentals = filter === 'All'
        ? rentals
        : rentals.filter(r => r.status === filter);

    const paymentBreakdown = getPaymentMethodBreakdown();

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <h1 className="admin-title">Rentals Management</h1>
                    <p className="admin-subtitle">Track and manage all car rental transactions.</p>
                </div>

                <div className="stats-grid" style={{ marginBottom: '2rem' }}>
                    <div style={{ background: '#1a1a1a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                        <div style={{ fontSize: '0.9rem', color: '#999', marginBottom: '0.5rem' }}>TOTAL RENTALS</div>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>{rentals.length}</div>
                    </div>
                    <div style={{ background: '#1a1a1a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                        <div style={{ fontSize: '0.9rem', color: '#999', marginBottom: '0.5rem' }}>PAYMENT METHODS</div>
                        {Object.entries(paymentBreakdown).map(([method, count]) => (
                            <div key={method} style={{ fontSize: '0.85rem', color: '#ccc', marginTop: '0.25rem' }}>
                                {method}: {count}
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => setFilter('All')}
                        className={`filter-btn ${filter === 'All' ? 'active' : ''}`}
                    >
                        All ({rentals.length})
                    </button>
                    <button
                        onClick={() => setFilter('Active')}
                        className={`filter-btn ${filter === 'Active' ? 'active' : ''}`}
                    >
                        Active ({rentals.filter(r => r.status === 'Active').length})
                    </button>
                    <button
                        onClick={() => setFilter('Completed')}
                        className={`filter-btn ${filter === 'Completed' ? 'active' : ''}`}
                    >
                        Completed ({rentals.filter(r => r.status === 'Completed').length})
                    </button>
                </div>

                <RentalsTable rentals={filteredRentals} title={`${filter} Rentals`} />
            </div>
        </div>
    );
};

export default AdminRentals;
