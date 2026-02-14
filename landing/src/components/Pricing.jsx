import React, { useState, useEffect } from "react";
import api from '../services/api';
import "./Pricing.css";
import EditableText from './common/EditableText';

const Pricing = ({ pricing: propPricing, isEditable = false, onContentSave }) => {
  const [content, setContent] = useState({
    section_title: 'POS Pricing Plans',
    section_subtitle: 'Choose the best plan for your business growth',
    basic_price: propPricing?.basic || '1000',
    standard_price: propPricing?.standard || '2000',
    premium_price: propPricing?.premium || '3000'
  });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await api.get('/sections/pricing/content');
      if (response.data && Object.keys(response.data).length > 0) {
        setContent(prev => ({ ...prev, ...response.data }));
      }
    } catch (error) {
      console.error("Failed to fetch pricing content", error);
    }
  };

  const handleSave = (key, value) => {
    setContent(prev => ({ ...prev, [key]: value }));
    if (onContentSave) {
      onContentSave(key, value);
    }
  };

  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-title-container">
        <EditableText
          tag="h2"
          className="pricing-title"
          initialValue={content.section_title}
          onSave={(val) => handleSave('section_title', val)}
          isEditable={isEditable}
        />
        <EditableText
          tag="p"
          className="pricing-subtitle"
          initialValue={content.section_subtitle}
          onSave={(val) => handleSave('section_subtitle', val)}
          isEditable={isEditable}
          type="textarea"
        />
      </div>

      <div className="pricing-cards">

        {/* BASIC PLAN */}
        <div className="pricing-card">
          <h3>Basic</h3>
          <p className="price">
            ₹<EditableText
              tag="span"
              initialValue={content.basic_price}
              onSave={(val) => handleSave('basic_price', val)}
              isEditable={isEditable}
            />
          </p>
          <ul>
            <li>✔ Billing & Invoicing</li>
            <li>✔ Product Management</li>
            <li>✔ Daily Reports</li>
            <li>✖ GST Reports</li>
          </ul>
          <button>Get Started</button>
        </div>

        {/* STANDARD PLAN */}
        <div className="pricing-card featured">
          <h3>Standard</h3>
          <p className="price">
            ₹<EditableText
              tag="span"
              initialValue={content.standard_price}
              onSave={(val) => handleSave('standard_price', val)}
              isEditable={isEditable}
            />
          </p>
          <ul>
            <li>✔ All Basic Features</li>
            <li>✔ GST Billing</li>
            <li>✔ Stock Management</li>
            <li>✔ Monthly Reports</li>
          </ul>
          <button>Most Popular</button>
        </div>

        {/* PREMIUM PLAN */}
        <div className="pricing-card">
          <h3>Premium</h3>
          <p className="price">
            ₹<EditableText
              tag="span"
              initialValue={content.premium_price}
              onSave={(val) => handleSave('premium_price', val)}
              isEditable={isEditable}
            />
          </p>
          <ul>
            <li>✔ All Standard Features</li>
            <li>✔ Multi-Store Support</li>
            <li>✔ Cloud Backup</li>
            <li>✔ 24/7 Support</li>
          </ul>
          <button>Buy Now</button>
        </div>

      </div>
    </section>
  );
};

export default Pricing;