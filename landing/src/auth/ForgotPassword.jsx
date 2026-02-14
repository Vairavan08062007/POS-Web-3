import React, { useState } from 'react';
import './Login.css';
import { authService } from '../services/authService';

const ForgotPassword = ({ onSwitchToLogin }) => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        try {
            const response = await authService.forgotPassword(email);
            setMessage(response.message);
        } catch (err) {
            setError('Failed to process request. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-container">
                <div className="login-card">
                    <h2 className="login-title">Reset Password</h2>
                    <p className="login-subtitle">Enter your email to receive a reset link</p>

                    {message && <div className="success-banner" style={{ background: '#d4edda', color: '#155724', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>{message}</div>}
                    {error && <div className="error-banner">{error}</div>}

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="input-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="login-button" disabled={loading}>
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </button>
                    </form>

                    <div className="demo-credentials">
                        <p><span className="link-text" onClick={onSwitchToLogin} style={{ cursor: 'pointer', color: '#007bff' }}>← Back to Login</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
