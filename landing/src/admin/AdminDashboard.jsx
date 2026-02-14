import React, { useState, useEffect } from 'react';
import './AdminDashboard.css';
import api from '../services/api';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import ProductDemo from '../components/ProductDemo';
import Footer from '../components/Footer';

// ... imports
import Login from '../auth/Login'; // Import Login component
import { authService } from '../services/authService';

function AdminDashboard() {
    const [sections, setSections] = useState([]);
    const [activeEditSection, setActiveEditSection] = useState('dashboard'); // Default to dashboard overview
    const [loading, setLoading] = useState(true);
    const [notification, setNotification] = useState(null); // { message, type: 'success'|'error' }

    useEffect(() => {
        fetchSections();
    }, []);

    // ... clear notification effect
    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => setNotification(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    const fetchSections = async () => {
        try {
            await api.post('/sections/setup');
            const response = await api.get('/sections');

            // Define order including Login
            const order = ['hero', 'features', 'pricing', 'demo', 'contact'];

            let sorted = response.data.sort((a, b) => {
                return order.indexOf(a.section_key) - order.indexOf(b.section_key);
            });

            // Manually add 'login' as a pseudo-section if not present (it's not in sections table but treated as one)
            // Or just handle it in the sidebar rendering separately.
            // Better to keep it separate in UI logic since it doesn't have an is_enabled toggle in the same way (or maybe it shouldn't be toggled off)

            setSections(sorted);
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch sections", error);
            setNotification({ message: "Failed to load sections", type: 'error' });
            setLoading(false);
        }
    };

    const handleToggle = async (sectionKey, currentStatus) => {
        try {
            await api.put(`/sections/${sectionKey}`, { is_enabled: !currentStatus });
            setSections(sections.map(sec =>
                sec.section_key === sectionKey ? { ...sec, is_enabled: !currentStatus } : sec
            ));
            setNotification({ message: `${sectionKey.charAt(0).toUpperCase() + sectionKey.slice(1)} section ${!currentStatus ? 'enabled' : 'disabled'}`, type: 'success' });
        } catch (error) {
            console.error("Failed to toggle section", error);
            setNotification({ message: "Failed to toggle section", type: 'error' });
        }
    };

    const handleSaveContent = async (sectionKey, key, value) => {
        try {
            if (sectionKey === 'login') {
                await authService.updateLoginContent(key, value);
            } else {
                await api.put(`/sections/${sectionKey}/content`, { key, value });
            }
            setNotification({ message: "Changes saved successfully", type: 'success' });
        } catch (error) {
            console.error("Failed to save content", error);
            setNotification({ message: "Failed to save changes", type: 'error' });
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('lastActivity');
        window.location.reload();
    };

    if (loading) return <div className="admin-loading">Loading Admin Dashboard...</div>;

    // Helper to get active section label
    const getActiveLabel = () => {
        if (activeEditSection === 'dashboard') return 'Dashboard Overview';
        if (activeEditSection === 'login') return 'Login Page';
        const sec = sections.find(s => s.section_key === activeEditSection);
        return sec ? sec.label : 'Unknown Section';
    };

    return (
        <div className="admin-container">
            {/* Notifications */}
            {notification && (
                <div className={`admin-notification ${notification.type}`}>
                    {notification.message}
                </div>
            )}

            {/* Sidebar Controls */}
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <div className="brand-logo">
                        <span className="brand-icon">⚡</span>
                        <h2>POSBill</h2>
                    </div>
                </div>

                <div className="sidebar-content">
                    <div className="sidebar-group">
                        <div className="sidebar-section-title">Main</div>
                        <div
                            className={`section-toggle-item ${activeEditSection === 'dashboard' ? 'active-section' : ''}`}
                            onClick={() => setActiveEditSection('dashboard')}
                        >
                            <div className="toggle-info">
                                <span className="toggle-icon">📊</span>
                                <span className="toggle-label">Dashboard</span>
                            </div>
                        </div>
                    </div>

                    <div className="sidebar-group">
                        <div className="sidebar-section-title">Landing Page</div>
                        {sections.map(section => {
                            const icons = { hero: '🏠', features: '✨', pricing: '💎', demo: '🎥', contact: '📞' };
                            return (
                                <div
                                    key={section.section_key}
                                    className={`section-toggle-item ${activeEditSection === section.section_key ? 'active-section' : ''}`}
                                    onClick={() => setActiveEditSection(section.section_key)}
                                >
                                    <div className="toggle-info">
                                        <span className="toggle-icon">{icons[section.section_key] || '📄'}</span>
                                        <span className="toggle-label">{section.label}</span>
                                    </div>
                                    {/* Toggle switch only for visibility, click anywhere else selects section */}
                                    <div onClick={(e) => e.stopPropagation()}>
                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={section.is_enabled}
                                                onChange={() => handleToggle(section.section_key, section.is_enabled)}
                                            />
                                            <span className="slider round"></span>
                                        </label>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="sidebar-group">
                        <div className="sidebar-section-title">Authentication</div>
                        {/* Login Page pseudo-section */}
                        <div
                            className={`section-toggle-item ${activeEditSection === 'login' ? 'active-section' : ''}`}
                            onClick={() => setActiveEditSection('login')}
                        >
                            <div className="toggle-info">
                                <span className="toggle-icon">🔐</span>
                                <span className="toggle-label">Login Page</span>
                            </div>
                            {/* Login page cannot be disabled, so no toggle */}
                        </div>
                    </div>
                </div>
                {/* Sidebar Footer Removed - Profile moved to Header */}
            </aside>

            {/* Main Content Area */}
            <main className="admin-main-wrapper">
                {/* Top Header */}
                <header className="admin-header">
                    <div className="header-left">
                        <h1 className="page-title">{getActiveLabel()}</h1>
                        <p className="page-subtitle">Manage your application content and settings</p>
                    </div>
                    <div className="header-right">
                        <div className="search-bar">
                            <span className="search-icon">🔍</span>
                            <input type="text" placeholder="Search..." />
                        </div>
                        <div className="header-actions">
                            <button className="icon-btn">🔔</button>
                            <button className="icon-btn">⚙️</button>
                        </div>
                        <div className="header-profile">
                            <div className="user-avatar-small">AD</div>
                            <span className="user-name-small">Admin</span>
                            <button onClick={handleLogout} className="header-logout-btn" title="Logout">
                                ↪️
                            </button>
                        </div>
                    </div>
                </header>

                <div className="admin-content-scrollable">
                    <div className="content-container">

                        {activeEditSection === 'dashboard' ? (
                            <div className="dashboard-overview">
                                {/* KPI Cards */}
                                <div className="kpi-grid">
                                    <div className="kpi-card">
                                        <div className="kpi-icon icon-blue">👥</div>
                                        <div className="kpi-data">
                                            <h3>Total Users</h3>
                                            <p className="kpi-value">1,234</p>
                                            <span className="kpi-trend trend-up">↑ 12% vs last month</span>
                                        </div>
                                    </div>
                                    <div className="kpi-card">
                                        <div className="kpi-icon icon-green">💰</div>
                                        <div className="kpi-data">
                                            <h3>Revenue</h3>
                                            <p className="kpi-value">$45,678</p>
                                            <span className="kpi-trend trend-up">↑ 8% vs last month</span>
                                        </div>
                                    </div>
                                    <div className="kpi-card">
                                        <div className="kpi-icon icon-purple">🛒</div>
                                        <div className="kpi-data">
                                            <h3>Active Subscriptions</h3>
                                            <p className="kpi-value">892</p>
                                            <span className="kpi-trend trend-up">↑ 5% vs last month</span>
                                        </div>
                                    </div>
                                    <div className="kpi-card">
                                        <div className="kpi-icon icon-orange">⚠️</div>
                                        <div className="kpi-data">
                                            <h3>Pending Support</h3>
                                            <p className="kpi-value">12</p>
                                            <span className="kpi-trend trend-down">↓ 2% vs last month</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Placeholder Charts / Analytics Area */}
                                <div className="analytics-section">
                                    <div className="chart-card large">
                                        <div className="card-header">
                                            <h3>Revenue Overview</h3>
                                            <select className="chart-filter">
                                                <option>Last 7 Days</option>
                                                <option>Last 30 Days</option>
                                                <option>This Year</option>
                                            </select>
                                        </div>
                                        <div className="chart-placeholder">
                                            <div className="bar-chart-mock">
                                                <div className="bar" style={{ height: '40%' }}></div>
                                                <div className="bar" style={{ height: '70%' }}></div>
                                                <div className="bar" style={{ height: '50%' }}></div>
                                                <div className="bar" style={{ height: '80%' }}></div>
                                                <div className="bar" style={{ height: '60%' }}></div>
                                                <div className="bar" style={{ height: '90%' }}></div>
                                                <div className="bar" style={{ height: '75%' }}></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="chart-card medium">
                                        <div className="card-header">
                                            <h3>User Distribution</h3>
                                        </div>
                                        <div className="donut-chart-mock">
                                            <div className="donut-ring"></div>
                                            <div className="donut-legend">
                                                <span>🔵 Free</span>
                                                <span>🟢 Pro</span>
                                                <span>🟣 Enterprise</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="editor-workspace">
                                <div className="editor-header-info">
                                    <p>You are editing the <strong>{getActiveLabel()}</strong> section. Click on any text to edit it inline.</p>
                                </div>

                                <div className="preview-canvas-wrapper">
                                    {activeEditSection === 'hero' && (
                                        <div className={`preview-section ${!sections.find(s => s.section_key === 'hero')?.is_enabled ? 'hidden-overlay' : ''}`}>
                                            {sections.find(s => s.section_key === 'hero')?.is_enabled === false && <div className="overlay-msg">Hidden</div>}
                                            <Hero isEditable={true} onContentSave={(k, v) => handleSaveContent('hero', k, v)} />
                                        </div>
                                    )}

                                    {activeEditSection === 'features' && (
                                        <div className={`preview-section ${!sections.find(s => s.section_key === 'features')?.is_enabled ? 'hidden-overlay' : ''}`}>
                                            {sections.find(s => s.section_key === 'features')?.is_enabled === false && <div className="overlay-msg">Hidden</div>}
                                            <Features isEditable={true} onContentSave={(k, v) => handleSaveContent('features', k, v)} />
                                        </div>
                                    )}

                                    {activeEditSection === 'pricing' && (
                                        <div className={`preview-section ${!sections.find(s => s.section_key === 'pricing')?.is_enabled ? 'hidden-overlay' : ''}`}>
                                            {sections.find(s => s.section_key === 'pricing')?.is_enabled === false && <div className="overlay-msg">Hidden</div>}
                                            <Pricing isEditable={true} onContentSave={(k, v) => handleSaveContent('pricing', k, v)} />
                                        </div>
                                    )}

                                    {activeEditSection === 'demo' && (
                                        <div className={`preview-section ${!sections.find(s => s.section_key === 'demo')?.is_enabled ? 'hidden-overlay' : ''}`}>
                                            {sections.find(s => s.section_key === 'demo')?.is_enabled === false && <div className="overlay-msg">Hidden</div>}
                                            <ProductDemo isEditable={true} onContentSave={(k, v) => handleSaveContent('demo', k, v)} />
                                        </div>
                                    )}

                                    {activeEditSection === 'contact' && (
                                        <div className={`preview-section ${!sections.find(s => s.section_key === 'contact')?.is_enabled ? 'hidden-overlay' : ''}`}>
                                            {sections.find(s => s.section_key === 'contact')?.is_enabled === false && <div className="overlay-msg">Hidden</div>}
                                            <Footer isEditable={true} onContentSave={(k, v) => handleSaveContent('contact', k, v)} />
                                        </div>
                                    )}

                                    {activeEditSection === 'login' && (
                                        <div className="preview-section">
                                            <Login
                                                isEditable={true}
                                                onContentSave={(k, v) => handleSaveContent('login', k, v)}
                                                onLogin={() => { }} // Dummy prop
                                                onSwitchToSignup={() => { }} // Dummy prop
                                                onSwitchToForgot={() => { }} // Dummy prop
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
