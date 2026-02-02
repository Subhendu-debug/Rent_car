import React, { useState, useEffect } from 'react';
import './OTPVerification.css';

const OTPVerification = ({ email, onVerify, onCancel, onResend }) => {
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
    const [canResend, setCanResend] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (timeLeft === 0) {
            setError('OTP has expired. Please request a new one.');
        }
    }, [timeLeft]);

    useEffect(() => {
        if (resendCooldown > 0) {
            const timer = setInterval(() => {
                setResendCooldown(prev => prev - 1);
            }, 1000);
            return () => clearInterval(timer);
        } else {
            setCanResend(true);
        }
    }, [resendCooldown]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleOtpChange = (e) => {
        const value = e.target.value.replace(/\D/g, '').slice(0, 6);
        setOtp(value);
        setError('');
    };

    const handleVerify = () => {
        if (otp.length !== 6) {
            setError('Please enter a 6-digit OTP');
            return;
        }

        if (timeLeft === 0) {
            setError('OTP has expired. Please request a new one.');
            return;
        }

        onVerify(otp);
    };

    const handleResend = () => {
        if (!canResend || resendCooldown > 0) return;

        setOtp('');
        setError('');
        setTimeLeft(300);
        setCanResend(false);
        setResendCooldown(60);
        onResend();
    };

    const getTimerClass = () => {
        if (timeLeft === 0) return 'expired';
        if (timeLeft < 60) return 'warning';
        return '';
    };

    return (
        <div className="otp-modal-overlay">
            <div className="otp-modal">
                <div className="otp-header">
                    <div className="otp-icon">📧</div>
                    <h2 className="otp-title">Verify Your Email</h2>
                    <p className="otp-subtitle">
                        We've sent a 6-digit verification code to<br />
                        <span className="otp-email">{email}</span>
                    </p>
                </div>

                <div className="otp-input-container">
                    <input
                        type="text"
                        className="otp-input"
                        placeholder="000000"
                        value={otp}
                        onChange={handleOtpChange}
                        maxLength={6}
                        autoFocus
                    />
                </div>

                <div className={`otp-timer ${getTimerClass()}`}>
                    {timeLeft > 0 ? (
                        <>Code expires in {formatTime(timeLeft)}</>
                    ) : (
                        <>Code has expired</>
                    )}
                </div>

                {error && (
                    <div className="otp-error">
                        <span>⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                <div className="otp-actions">
                    <button
                        className="verify-btn"
                        onClick={handleVerify}
                        disabled={otp.length !== 6 || timeLeft === 0}
                    >
                        Verify Email
                    </button>

                    <button
                        className="resend-btn"
                        onClick={handleResend}
                        disabled={!canResend || resendCooldown > 0}
                    >
                        {resendCooldown > 0
                            ? `Resend Code (${resendCooldown}s)`
                            : 'Resend Code'
                        }
                    </button>

                    <button className="cancel-btn" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OTPVerification;
