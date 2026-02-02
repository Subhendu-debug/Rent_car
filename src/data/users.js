export const users = [
    {
        id: 'USR-001',
        name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '+1 (555) 123-4567',
        registrationDate: '2025-11-15',
        totalRentals: 2,
        totalSpent: 15300,
        status: 'Active'
    },
    {
        id: 'USR-002',
        name: 'Sarah Johnson',
        email: 'sarah.j@email.com',
        phone: '+1 (555) 234-5678',
        registrationDate: '2025-12-01',
        totalRentals: 1,
        totalSpent: 6000,
        status: 'Active'
    },
    {
        id: 'USR-003',
        name: 'Michael Chen',
        email: 'mchen@email.com',
        phone: '+1 (555) 345-6789',
        registrationDate: '2025-10-20',
        totalRentals: 1,
        totalSpent: 6650,
        status: 'Active'
    },
    {
        id: 'USR-004',
        name: 'Emily Davis',
        email: 'emily.davis@email.com',
        phone: '+1 (555) 456-7890',
        registrationDate: '2026-01-05',
        totalRentals: 1,
        totalSpent: 2250,
        status: 'Active'
    },
    {
        id: 'USR-005',
        name: 'David Martinez',
        email: 'david.m@email.com',
        phone: '+1 (555) 567-8901',
        registrationDate: '2025-12-10',
        totalRentals: 1,
        totalSpent: 4800,
        status: 'Active'
    },
    {
        id: 'USR-006',
        name: 'Lisa Anderson',
        email: 'lisa.a@email.com',
        phone: '+1 (555) 678-9012',
        registrationDate: '2026-01-08',
        totalRentals: 1,
        totalSpent: 3200,
        status: 'Active'
    },
    {
        id: 'USR-007',
        name: 'Robert Wilson',
        email: 'rwilson@email.com',
        phone: '+1 (555) 789-0123',
        registrationDate: '2025-11-28',
        totalRentals: 1,
        totalSpent: 3600,
        status: 'Active'
    }
];

export const getUserStats = () => {
    return {
        totalUsers: users.length,
        activeUsers: users.filter(u => u.status === 'Active').length,
        totalRevenue: users.reduce((sum, u) => sum + u.totalSpent, 0),
        avgSpendPerUser: users.reduce((sum, u) => sum + u.totalSpent, 0) / users.length
    };
};
