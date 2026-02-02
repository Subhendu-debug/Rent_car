import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Demo admin credentials
const ADMIN_CREDENTIALS = {
    email: 'admin@luxedrive.com',
    password: 'LuxeAdmin2026!',
    name: 'Admin User',
    role: 'admin'
};

// Demo user for testing
const DEMO_USER = {
    email: 'john.smith@email.com',
    password: 'Test123!',
    name: 'John Smith',
    phone: '+1 (555) 123-4567',
    role: 'user'
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('luxedrive_user');
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (error) {
                console.error('Error parsing saved user:', error);
                localStorage.removeItem('luxedrive_user');
            }
        }
        setLoading(false);
    }, []);

    // Save user to localStorage whenever it changes
    useEffect(() => {
        if (user) {
            localStorage.setItem('luxedrive_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('luxedrive_user');
        }
    }, [user]);

    const login = (email, password) => {
        // Check admin credentials
        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
            const adminUser = {
                email: ADMIN_CREDENTIALS.email,
                name: ADMIN_CREDENTIALS.name,
                role: ADMIN_CREDENTIALS.role,
                id: 'admin-001'
            };
            setUser(adminUser);
            return { success: true, user: adminUser };
        }

        // Check demo user
        if (email === DEMO_USER.email && password === DEMO_USER.password) {
            const demoUser = {
                email: DEMO_USER.email,
                name: DEMO_USER.name,
                phone: DEMO_USER.phone,
                role: DEMO_USER.role,
                id: 'user-001'
            };
            setUser(demoUser);
            return { success: true, user: demoUser };
        }

        // Check registered users from localStorage
        const users = JSON.parse(localStorage.getItem('luxedrive_registered_users') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            return { success: true, user: userWithoutPassword };
        }

        return { success: false, error: 'Invalid email or password' };
    };

    const register = (userData) => {
        const { name, email, phone, password } = userData;

        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('luxedrive_registered_users') || '[]');
        const existingUser = users.find(u => u.email === email);

        if (existingUser) {
            return { success: false, error: 'Email already registered' };
        }

        // Create new user
        const newUser = {
            id: `user-${Date.now()}`,
            name,
            email,
            phone,
            password, // In production, this should be hashed!
            role: 'user',
            registeredAt: new Date().toISOString()
        };

        // Save to localStorage
        users.push(newUser);
        localStorage.setItem('luxedrive_registered_users', JSON.stringify(users));

        // Auto-login after registration
        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);

        return { success: true, user: userWithoutPassword };
    };

    const logout = () => {
        setUser(null);
    };

    const isAuthenticated = () => {
        return !!user;
    };

    const isAdmin = () => {
        return user?.role === 'admin';
    };

    // OTP Functions
    const generateOTP = () => {
        return Math.floor(100000 + Math.random() * 900000).toString();
    };

    const sendOTP = (email) => {
        const otp = generateOTP();
        const otpData = {
            email,
            code: otp,
            expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
            attempts: 0
        };

        // Store OTP in localStorage (in production, store in backend)
        localStorage.setItem('luxedrive_otp', JSON.stringify(otpData));

        // Simulate email sending (Demo mode)
        console.log(`
╔════════════════════════════════════════════════════════╗
║           📧 SIMULATED EMAIL - LuxeDrive              ║
╠════════════════════════════════════════════════════════╣
║  To: ${email.padEnd(49)}║
║  Subject: Verify Your LuxeDrive Account               ║
║                                                        ║
║  Your verification code is:                           ║
║                                                        ║
║         🔐  ${otp}  🔐                               ║
║                                                        ║
║  This code expires in 5 minutes.                      ║
║  Do not share this code with anyone.                  ║
╚════════════════════════════════════════════════════════╝
        `);

        // Also show alert for demo
        alert(`🔐 Demo Mode - Email Verification\n\nYour OTP is: ${otp}\n\n📧 In production, this would be sent to:\n${email}\n\nThe OTP will expire in 5 minutes.`);

        return { success: true };
    };

    const verifyOTP = (email, enteredOTP) => {
        const storedOTPData = localStorage.getItem('luxedrive_otp');

        if (!storedOTPData) {
            return { success: false, error: 'No OTP found. Please request a new one.' };
        }

        const otpData = JSON.parse(storedOTPData);

        // Check if OTP is for the correct email
        if (otpData.email !== email) {
            return { success: false, error: 'Invalid OTP session.' };
        }

        // Check if OTP has expired
        if (Date.now() > otpData.expiresAt) {
            localStorage.removeItem('luxedrive_otp');
            return { success: false, error: 'OTP has expired. Please request a new one.' };
        }

        // Check attempt limit
        if (otpData.attempts >= 3) {
            localStorage.removeItem('luxedrive_otp');
            return { success: false, error: 'Maximum attempts exceeded. Please request a new OTP.' };
        }

        // Verify OTP
        if (otpData.code === enteredOTP) {
            localStorage.removeItem('luxedrive_otp');
            return { success: true };
        } else {
            // Increment attempts
            otpData.attempts += 1;
            localStorage.setItem('luxedrive_otp', JSON.stringify(otpData));
            const attemptsLeft = 3 - otpData.attempts;
            return {
                success: false,
                error: `Incorrect OTP. ${attemptsLeft} attempt${attemptsLeft !== 1 ? 's' : ''} remaining.`
            };
        }
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated,
        isAdmin,
        generateOTP,
        sendOTP,
        verifyOTP
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
