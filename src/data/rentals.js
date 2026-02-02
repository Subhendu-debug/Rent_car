export const rentals = [
    {
        id: 'RNT-001',
        userId: 'USR-001',
        userName: 'John Smith',
        userEmail: 'john.smith@email.com',
        carId: 1,
        carName: 'Porsche 911 GT3 RS',
        pickupDate: '2026-02-01',
        returnDate: '2026-02-05',
        pickupLocation: 'Los Angeles (LAX)',
        returnLocation: 'Los Angeles (LAX)',
        days: 4,
        dailyRate: 1200,
        totalAmount: 4800,
        paymentMethod: 'Credit Card',
        paymentStatus: 'Completed',
        status: 'Active',
        bookingDate: '2026-01-25T10:30:00'
    },
    {
        id: 'RNT-002',
        userId: 'USR-002',
        userName: 'Sarah Johnson',
        userEmail: 'sarah.j@email.com',
        carId: 3,
        carName: 'Lamborghini Huracán',
        pickupDate: '2026-01-28',
        returnDate: '2026-02-01',
        pickupLocation: 'Miami (MIA)',
        returnLocation: 'Miami (MIA)',
        days: 4,
        dailyRate: 1500,
        totalAmount: 6000,
        paymentMethod: 'Debit Card',
        paymentStatus: 'Completed',
        status: 'Completed',
        bookingDate: '2026-01-20T14:15:00'
    },
    {
        id: 'RNT-003',
        userId: 'USR-003',
        userName: 'Michael Chen',
        userEmail: 'mchen@email.com',
        carId: 2,
        carName: 'Mercedes-AMG GT',
        pickupDate: '2026-02-02',
        returnDate: '2026-02-09',
        pickupLocation: 'New York (JFK)',
        returnLocation: 'New York (JFK)',
        days: 7,
        dailyRate: 950,
        totalAmount: 6650,
        paymentMethod: 'PayPal',
        paymentStatus: 'Completed',
        status: 'Active',
        bookingDate: '2026-01-28T09:45:00'
    },
    {
        id: 'RNT-004',
        userId: 'USR-004',
        userName: 'Emily Davis',
        userEmail: 'emily.davis@email.com',
        carId: 5,
        carName: 'BMW M4 Competition',
        pickupDate: '2026-01-25',
        returnDate: '2026-01-28',
        pickupLocation: 'Los Angeles (LAX)',
        returnLocation: 'Los Angeles (LAX)',
        days: 3,
        dailyRate: 750,
        totalAmount: 2250,
        paymentMethod: 'Credit Card',
        paymentStatus: 'Completed',
        status: 'Completed',
        bookingDate: '2026-01-18T16:20:00'
    },
    {
        id: 'RNT-005',
        userId: 'USR-005',
        userName: 'David Martinez',
        userEmail: 'david.m@email.com',
        carId: 6,
        carName: 'Ferrari F8 Tributo',
        pickupDate: '2026-02-03',
        returnDate: '2026-02-06',
        pickupLocation: 'Miami (MIA)',
        returnLocation: 'Miami (MIA)',
        days: 3,
        dailyRate: 1600,
        totalAmount: 4800,
        paymentMethod: 'Credit Card',
        paymentStatus: 'Completed',
        status: 'Active',
        bookingDate: '2026-01-29T11:00:00'
    },
    {
        id: 'RNT-006',
        userId: 'USR-006',
        userName: 'Lisa Anderson',
        userEmail: 'lisa.a@email.com',
        carId: 4,
        carName: 'Audi RS e-tron GT',
        pickupDate: '2026-01-22',
        returnDate: '2026-01-26',
        pickupLocation: 'New York (JFK)',
        returnLocation: 'New York (JFK)',
        days: 4,
        dailyRate: 800,
        totalAmount: 3200,
        paymentMethod: 'Debit Card',
        paymentStatus: 'Completed',
        status: 'Completed',
        bookingDate: '2026-01-15T13:30:00'
    },
    {
        id: 'RNT-007',
        userId: 'USR-007',
        userName: 'Robert Wilson',
        userEmail: 'rwilson@email.com',
        carId: 1,
        carName: 'Porsche 911 GT3 RS',
        pickupDate: '2026-01-30',
        returnDate: '2026-02-02',
        pickupLocation: 'Los Angeles (LAX)',
        returnLocation: 'Los Angeles (LAX)',
        days: 3,
        dailyRate: 1200,
        totalAmount: 3600,
        paymentMethod: 'PayPal',
        paymentStatus: 'Completed',
        status: 'Completed',
        bookingDate: '2026-01-24T08:15:00'
    },
    {
        id: 'RNT-008',
        userId: 'USR-001',
        userName: 'John Smith',
        userEmail: 'john.smith@email.com',
        carId: 3,
        carName: 'Lamborghini Huracán',
        pickupDate: '2026-02-10',
        returnDate: '2026-02-17',
        pickupLocation: 'Miami (MIA)',
        returnLocation: 'Miami (MIA)',
        days: 7,
        dailyRate: 1500,
        totalAmount: 10500,
        paymentMethod: 'Credit Card',
        paymentStatus: 'Pending',
        status: 'Active',
        bookingDate: '2026-02-01T10:00:00'
    }
];

// Analytics helper functions
export const getRentalStats = () => {
    const activeRentals = rentals.filter(r => r.status === 'Active').length;
    const completedRentals = rentals.filter(r => r.status === 'Completed').length;
    const totalRevenue = rentals.reduce((sum, r) => sum + r.totalAmount, 0);
    const avgRentalValue = totalRevenue / rentals.length;

    return {
        activeRentals,
        completedRentals,
        totalRentals: rentals.length,
        totalRevenue,
        avgRentalValue
    };
};

export const getPaymentMethodBreakdown = () => {
    const breakdown = {};
    rentals.forEach(r => {
        breakdown[r.paymentMethod] = (breakdown[r.paymentMethod] || 0) + 1;
    });
    return breakdown;
};

export const getDailyRentals = () => {
    // Mock daily data for last 7 days
    return [
        { day: 'Mon', count: 5 },
        { day: 'Tue', count: 8 },
        { day: 'Wed', count: 12 },
        { day: 'Thu', count: 7 },
        { day: 'Fri', count: 15 },
        { day: 'Sat', count: 10 },
        { day: 'Sun', count: 6 }
    ];
};

export const getWeeklyRentals = () => {
    // Mock weekly data for last 4 weeks
    return [
        { week: 'Week 1', count: 18 },
        { week: 'Week 2', count: 25 },
        { week: 'Week 3', count: 32 },
        { week: 'Week 4', count: 28 }
    ];
};

export const getMonthlyRentals = () => {
    // Mock monthly data for last 6 months
    return [
        { month: 'Sep', count: 45 },
        { month: 'Oct', count: 52 },
        { month: 'Nov', count: 48 },
        { month: 'Dec', count: 65 },
        { month: 'Jan', count: 58 },
        { month: 'Feb', count: 63 }
    ];
};
