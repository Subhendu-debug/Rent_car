import React from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import StatsCard from '../../components/admin/StatsCard';
import RentalChart from '../../components/admin/RentalChart';
import RentalsTable from '../../components/admin/RentalsTable';
import { rentals, getRentalStats } from '../../data/rentals';
import { getUserStats } from '../../data/users';
import './AdminLayout.css';

const AdminDashboard = () => {
    const rentalStats = getRentalStats();
    const userStats = getUserStats();
    const recentRentals = rentals.slice(0, 5);

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <h1 className="admin-title">Dashboard Overview</h1>
                    <p className="admin-subtitle">Welcome back! Here's what's happening with your car rental business.</p>
                </div>

                <div className="stats-grid">
                    <StatsCard
                        icon="💰"
                        title="Total Revenue"
                        value={`$${rentalStats.totalRevenue.toLocaleString()}`}
                        trend={12.5}
                        trendValue="from last month"
                    />
                    <StatsCard
                        icon="🚗"
                        title="Active Rentals"
                        value={rentalStats.activeRentals}
                        trend={8.2}
                        trendValue="from last week"
                    />
                    <StatsCard
                        icon="👥"
                        title="Total Users"
                        value={userStats.totalUsers}
                        trend={15.3}
                        trendValue="from last month"
                    />
                    <StatsCard
                        icon="📈"
                        title="Avg. Rental Value"
                        value={`$${Math.round(rentalStats.avgRentalValue).toLocaleString()}`}
                        trend={5.7}
                        trendValue="from last month"
                    />
                </div>

                <div className="dashboard-grid">
                    <RentalChart />
                    <RentalsTable rentals={recentRentals} title="Recent Rentals" />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
