import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './Hero.css';
import EditableText from './common/EditableText';

function Hero({ isEditable = false, onContentSave }) {
  const [content, setContent] = useState({
    badge: '🚀 #1 POS Solution in India',
    title: 'Modern POS Billing System for Your Business',
    subtitle: 'Fast, reliable, and GST-compliant billing software designed for Indian retailers, restaurants, and businesses. Start billing in minutes with our intuitive interface.',
    cta_primary: 'Start Free Trial',
    cta_secondary: 'Watch Demo'
  });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await api.get('/sections/hero/content');
      if (response.data && Object.keys(response.data).length > 0) {
        setContent(prev => ({ ...prev, ...response.data }));
      }
    } catch (error) {
      console.error("Failed to fetch hero content", error);
    }
  };

  const handleSave = (key, value) => {
    setContent(prev => ({ ...prev, [key]: value }));
    if (onContentSave) {
      onContentSave(key, value);
    }
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <EditableText
              initialValue={content.badge}
              onSave={(val) => handleSave('badge', val)}
              isEditable={isEditable}
            />
          </div>
          <EditableText
            tag="h1"
            initialValue={content.title}
            onSave={(val) => handleSave('title', val)}
            isEditable={isEditable}
          />
          <div className="hero-subtitle">
            <EditableText
              tag="p"
              initialValue={content.subtitle}
              onSave={(val) => handleSave('subtitle', val)}
              isEditable={isEditable}
              type="textarea"
            />
          </div>
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>GST Compliant</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Offline Mode</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Cloud Backup</span>
            </div>
          </div>
          <div className="hero-cta">
            <a href="#trial" className="btn btn-primary" onClick={e => isEditable && e.preventDefault()}>
              <EditableText
                tag="span"
                initialValue={content.cta_primary}
                onSave={(val) => handleSave('cta_primary', val)}
                isEditable={isEditable}
              />
              {!isEditable && <span className="btn-arrow">→</span>}
            </a>
            <a href="#demo" className="btn btn-secondary" onClick={e => isEditable && e.preventDefault()}>
              <span className="play-icon">▶</span>
              <EditableText
                tag="span"
                initialValue={content.cta_secondary}
                onSave={(val) => handleSave('cta_secondary', val)}
                isEditable={isEditable}
              />
            </a>
          </div>
          <div className="hero-stats">
            {/* Stats could be editable too if needed */}
            <div className="stat-item">
              <strong>500+</strong>
              <span>Active Businesses</span>
            </div>
            <div className="stat-item">
              <strong>50K+</strong>
              <span>Daily Transactions</span>
            </div>
            <div className="stat-item">
              <strong>99.9%</strong>
              <span>Uptime</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          {/* Mockup remains static for now */}
          <div className="dashboard-mockup">
            <div className="mockup-header">
              <div className="mockup-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="mockup-title">POSBill Dashboard</div>
            </div>
            <div className="mockup-content">
              {/* Complex mockup content omitted for brevity, keeping structure */}
              <div className="mockup-sidebar">
                <div className="sidebar-item active">📊 Dashboard</div>
                <div className="sidebar-item">🛒 Billing</div>
                <div className="sidebar-item">📦 Inventory</div>
                <div className="sidebar-item">📈 Reports</div>
                <div className="sidebar-item">👥 Customers</div>
              </div>
              <div className="mockup-main">
                <div className="stats-grid">
                  <div className="stat-card blue">
                    <div className="stat-value">₹45,280</div>
                    <div className="stat-label">Today's Sales</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C300,80 600,80 900,40 L1200,0 L1200,120 L0,120 Z" fill="#ffffff"></path>
        </svg>
      </div>
    </section>
  );
}

export default Hero;
