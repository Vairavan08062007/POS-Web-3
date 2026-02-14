import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './ProductDemo.css';
import EditableText from './common/EditableText';

function ProductDemo({ isEditable = false, onContentSave }) {
  const [content, setContent] = useState({
    section_title: 'See It In Action',
    section_subtitle: 'Simple, fast, and efficient - designed for everyone',
    card_1_title: 'Fast Billing',
    card_1_desc: 'Scan products, add to cart, and complete checkout in seconds',
    card_2_title: 'Easy Product Entry',
    card_2_desc: 'Add products with just name, price, and stock - simple form, no complexity',
    card_3_title: 'Clear Reports',
    card_3_desc: 'See your sales at a glance - no confusion, just the numbers that matter',
  });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await api.get('/sections/demo/content');
      if (response.data && Object.keys(response.data).length > 0) {
        setContent(prev => ({ ...prev, ...response.data }));
      }
    } catch (error) {
      console.error("Failed to fetch demo content", error);
    }
  };

  const handleSave = (key, value) => {
    setContent(prev => ({ ...prev, [key]: value }));
    if (onContentSave) {
      onContentSave(key, value);
    }
  };

  return (
    <section className="product-demo" id="demo">
      <div className="container">
        <EditableText
          tag="h2"
          initialValue={content.section_title}
          onSave={(val) => handleSave('section_title', val)}
          isEditable={isEditable}
        />
        <EditableText
          tag="p"
          className="section-subtitle"
          initialValue={content.section_subtitle}
          onSave={(val) => handleSave('section_subtitle', val)}
          isEditable={isEditable}
          type="textarea"
        />

        <div className="demo-grid">
          {/* Billing Screen */}
          <div className="demo-card">
            <div className="demo-mockup billing-screen">
              {/* Mockup SVG/HTML retained */}
              <div className="screen-header">
                <div className="header-title"><span className="icon">🛒</span><span>New Bill</span></div>
              </div>
              <div className="screen-body">
                <div className="bill-items">
                  <div className="bill-item"><span className="item-name">Rice 1kg</span><span className="item-price">₹100</span></div>
                  <div className="bill-item"><span className="item-name">Sugar 1kg</span><span className="item-price">₹45</span></div>
                </div>
                <div className="bill-footer"><span className="amount">Total: ₹145</span></div>
              </div>
            </div>
            <EditableText
              tag="h3"
              initialValue={content.card_1_title}
              onSave={(val) => handleSave('card_1_title', val)}
              isEditable={isEditable}
            />
            <EditableText
              tag="p"
              initialValue={content.card_1_desc}
              onSave={(val) => handleSave('card_1_desc', val)}
              isEditable={isEditable}
              type="textarea"
            />
          </div>

          {/* Add Product Screen */}
          <div className="demo-card">
            <div className="demo-mockup inventory-screen">
              <div className="screen-header">
                <div className="header-title"><span className="icon">➕</span><span>Add Product</span></div>
              </div>
              <div className="screen-body">
                <div className="form-group"><label>Name</label><div className="input-field"></div></div>
                <div className="form-group"><label>Price</label><div className="input-field"></div></div>
                <button className="save-btn">Save</button>
              </div>
            </div>
            <EditableText
              tag="h3"
              initialValue={content.card_2_title}
              onSave={(val) => handleSave('card_2_title', val)}
              isEditable={isEditable}
            />
            <EditableText
              tag="p"
              initialValue={content.card_2_desc}
              onSave={(val) => handleSave('card_2_desc', val)}
              isEditable={isEditable}
              type="textarea"
            />
          </div>

          {/* View Reports Screen */}
          <div className="demo-card">
            <div className="demo-mockup reports-screen">
              <div className="screen-header">
                <div className="header-title"><span className="icon">📊</span><span>Sales</span></div>
              </div>
              <div className="screen-body">
                <div className="summary-cards">
                  <div className="summary-card blue"><div className="card-value">₹12,450</div></div>
                </div>
              </div>
            </div>
            <EditableText
              tag="h3"
              initialValue={content.card_3_title}
              onSave={(val) => handleSave('card_3_title', val)}
              isEditable={isEditable}
            />
            <EditableText
              tag="p"
              initialValue={content.card_3_desc}
              onSave={(val) => handleSave('card_3_desc', val)}
              isEditable={isEditable}
              type="textarea"
            />
          </div>
        </div>

        <div className="demo-features">
          <div className="feature-highlight">
            <span className="highlight-icon">⚡</span>
            <div className="highlight-text">
              <strong>3 Simple Steps:</strong> Scan → Bill → Print. That's it!
            </div>
          </div>
          <div className="feature-highlight">
            <span className="highlight-icon">👨‍💼</span>
            <div className="highlight-text">
              <strong>No Training Needed:</strong> Your staff can start using it immediately
            </div>
          </div>
          <div className="feature-highlight">
            <span className="highlight-icon">📱</span>
            <div className="highlight-text">
              <strong>Works Everywhere:</strong> Desktop, tablet, or mobile - your choice
            </div>
          </div>
        </div>

        <div className="demo-cta">
          <a href="#trial" className="btn btn-secondary">
            Try It Free Now
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProductDemo;