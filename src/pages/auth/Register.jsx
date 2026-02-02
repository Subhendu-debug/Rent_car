import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import OTPVerification from '../../components/auth/OTPVerification';
import './Auth.css';

const Register = () => {
    const navigate = useNavigate();
    const { register, sendOTP, verifyOTP } = useAuth();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [pendingUserData, setPendingUserData] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        if (!formData.name || !formData.email || !formData.phone || !formData.password) {
            setError('Please fill in all fields');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        // Store form data temporarily
        setPendingUserData({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password
        });

        // Send OTP
        const result = sendOTP(formData.email);
        if (result.success) {
            setShowOTP(true);
            setError('');
        }
    };

    const handleVerifyOTP = (otp) => {
        const result = verifyOTP(pendingUserData.email, otp);

        if (result.success) {
            // OTP verified - complete registration
            const registerResult = register(pendingUserData);

            if (registerResult.success) {
                navigate('/', { replace: true });
            } else {
                setError(registerResult.error);
                setShowOTP(false);
            }
        } else {
            setError(result.error);
        }
    };

    const handleCancelOTP = () => {
        setShowOTP(false);
        setPendingUserData(null);
    };

    const handleResendOTP = () => {
        sendOTP(pendingUserData.email);
    };

    return (
        <>
            <div className="auth-container">
                <div className="auth-card">
                    <Link to="/" className="back-home">← Back to Home</Link>

                    <div className="auth-header">
                        <div className="auth-logo">LuxeDrive</div>
                        <h1 className="auth-title">Create Account</h1>
                        <p className="auth-subtitle">Join us for premium car rentals</p>
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="your@email.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Phone Number</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="+1 (555) 000-0000"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="At least 6 characters"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                placeholder="Re-enter password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                        </div>

                        {error && !showOTP && (
                            <div className="error-message">
                                <span>⚠️</span>
                                <span>{error}</span>
                            </div>
                        )}

                        <button type="submit" className="submit-btn">
                            Create Account
                        </button>
                    </form>

                    <div className="auth-footer">
                        Already have an account? <Link to="/login" className="auth-link">Sign in</Link>
                    </div>
                </div>
            </div>

            {showOTP && (
                <OTPVerification
                    email={pendingUserData.email}
                    onVerify={handleVerifyOTP}
                    onCancel={handleCancelOTP}
                    onResend={handleResendOTP}
                />
            )}
        </>
    );
};

export default Register;
