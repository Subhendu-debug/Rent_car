import React from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { users, getUserStats } from '../../data/users';
import './AdminLayout.css';

const AdminUsers = () => {
    const userStats = getUserStats();

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <h1 className="admin-title">Users Management</h1>
                    <p className="admin-subtitle">View and manage registered users.</p>
                </div>

                <div className="stats-grid" style={{ marginBottom: '2rem' }}>
                    <div style={{ background: '#1a1a1a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                        <div style={{ fontSize: '0.9rem', color: '#999', marginBottom: '0.5rem' }}>TOTAL USERS</div>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>{userStats.totalUsers}</div>
                    </div>
                    <div style={{ background: '#1a1a1a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                        <div style={{ fontSize: '0.9rem', color: '#999', marginBottom: '0.5rem' }}>ACTIVE USERS</div>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>{userStats.activeUsers}</div>
                    </div>
                    <div style={{ background: '#1a1a1a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                        <div style={{ fontSize: '0.9rem', color: '#999', marginBottom: '0.5rem' }}>AVG. SPEND / USER</div>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>${Math.round(userStats.avgSpendPerUser).toLocaleString()}</div>
                    </div>
                </div>

                <div style={{ background: '#1a1a1a', borderRadius: '12px', border: '1px solid #333', overflow: 'hidden' }}>
                    <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #333' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>All Users</h3>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead style={{ background: '#0f0f0f' }}>
                                <tr>
                                    <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>ID</th>
                                    <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Name</th>
                                    <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Contact</th>
                                    <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Joined</th>
                                    <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Rentals</th>
                                    <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Total Spent</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user.id} style={{ borderTop: '1px solid #2a2a2a' }}>
                                        <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>{user.id}</td>
                                        <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>{user.name}</td>
                                        <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>
                                            <div>{user.email}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#999' }}>{user.phone}</div>
                                        </td>
                                        <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem', color: '#999' }}>{user.registrationDate}</td>
                                        <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem', fontWeight: 600 }}>{user.totalRentals}</td>
                                        <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem', fontWeight: 600 }}>${user.totalSpent.toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;
