import React, { useState } from 'react';
import './Login.css';
import { authService } from '../services/authService';

// Note: In a real app, you'd extract the token from the URL params.
// Here we'll simulate it or assume the user pastes it, or simplistic routing.
// For this 'mini' implementation without a full router, we might assume a specialized route passed via props.
const ResetPassword = ({ onSwitchToLogin, token }) => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError("Passwords don't match");
            return;
        }

        try {
            await authService.resetPassword(token, password);
            setMessage("Password successfully reset. You can now login.");
        } catch (err) {
            setError("Failed to reset password. Token may be invalid or expired.");
        }
    };

    if (message) {
        return (
            <div className="login-wrapper">
                <div className="login-container">
                    <div className="login-card">
                        <h2 className="login-title">Success!</h2>
                        <p className="login-subtitle">{message}</p>
                        <button className="login-button" onClick={onSwitchToLogin}>
                            Go to Login
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="login-wrapper">
            <div className="login-container">
                <div className="login-card">
                    <h2 className="login-title">New Password</h2>

                    {error && <div className="error-banner">{error}</div>}

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="input-group">
                            <label>New Password</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                        </div>
                        <div className="input-group">
                            <label>Confirm Password</label>
                            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                        </div>

                        <button type="submit" className="login-button">
                            Reset Password
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
