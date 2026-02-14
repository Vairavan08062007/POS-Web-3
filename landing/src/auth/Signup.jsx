import React, { useState } from 'react';
import './Login.css'; // Reuse Login styles
import { authService } from '../services/authService';

const Signup = ({ onSwitchToLogin }) => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        confirm_password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirm_password) {
            setError("Passwords don't match");
            return;
        }

        setLoading(true);
        try {
            await authService.register({
                username: formData.email, // Using email as username
                email: formData.email,
                password: formData.password,
                first_name: formData.first_name,
                last_name: formData.last_name,
                role: 'customer' // Force customer role for self-signup
            });
            setSuccess(true);
        } catch (err) {
            setError(typeof err === 'string' ? err : 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="login-wrapper">
                <div className="login-container">
                    <div className="login-card">
                        <h2 className="login-title">Account Created!</h2>
                        <p className="login-subtitle">You can now sign in with your email.</p>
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
                <div className="login-header">
                    <div className="logo-section">
                        <div className="logo-icon">📝</div>
                        <h1 className="brand-name">Create Account</h1>
                    </div>
                </div>

                <div className="login-card">
                    {error && <div className="error-banner">{error}</div>}

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="input-group">
                            <label>First Name</label>
                            <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} required />
                        </div>

                        <div className="input-group">
                            <label>Last Name</label>
                            <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required />
                        </div>

                        <div className="input-group">
                            <label>Email</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input type="password" name="password" value={formData.password} onChange={handleChange} required />
                        </div>

                        <div className="input-group">
                            <label>Confirm Password</label>
                            <input type="password" name="confirm_password" value={formData.confirm_password} onChange={handleChange} required />
                        </div>

                        <button type="submit" className="login-button" disabled={loading}>
                            {loading ? 'Creating Account...' : 'Sign Up'}
                        </button>
                    </form>

                    <div className="demo-credentials">
                        <p>Already have an account? <span className="link-text" onClick={onSwitchToLogin} style={{ cursor: 'pointer', color: '#007bff' }}>Sign In</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
