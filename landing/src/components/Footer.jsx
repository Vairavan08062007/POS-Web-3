import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './Footer.css';
import EditableText from './common/EditableText';

function Footer({ isEditable = false, onContentSave }) {
  const [content, setContent] = useState({
    company_name: 'NPM Tech Solutions',
    address_line_1: 'No 12, Parsn Sristi Mahal',
    address_line_2: 'Vilangudi, Madurai',
    email: 'info@posbill.com',
    phone: '+91 98765 43210',
    footer_text: 'Modern POS billing system for Indian businesses. Fast, reliable, and GST-compliant.'
  });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await api.get('/sections/contact/content');
      if (response.data && Object.keys(response.data).length > 0) {
        setContent(prev => ({ ...prev, ...response.data }));
      }
    } catch (error) {
      console.error("Failed to fetch contact content", error);
    }
  };

  const handleSave = (key, value) => {
    setContent(prev => ({ ...prev, [key]: value }));
    if (onContentSave) {
      onContentSave(key, value);
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-section">
          <h3>POSBill</h3>
          <EditableText
            tag="p"
            initialValue={content.footer_text}
            onSave={(val) => handleSave('footer_text', val)}
            isEditable={isEditable}
            type="textarea"
          />
        </div>

        <div className="footer-section">
          <h4>Product</h4>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#demo">Demo</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>
            <strong>
              <EditableText
                tag="span"
                initialValue={content.company_name}
                onSave={(val) => handleSave('company_name', val)}
                isEditable={isEditable}
              />
            </strong>
          </p>
          <p>
            <EditableText
              tag="span"
              initialValue={content.address_line_1}
              onSave={(val) => handleSave('address_line_1', val)}
              isEditable={isEditable}
            />
          </p>
          <p>
            <EditableText
              tag="span"
              initialValue={content.address_line_2}
              onSave={(val) => handleSave('address_line_2', val)}
              isEditable={isEditable}
            />
          </p>
          <p>Email:
            <EditableText
              tag="span"
              initialValue={content.email}
              onSave={(val) => handleSave('email', val)}
              isEditable={isEditable}
            />
          </p>
          <p>Phone:
            <EditableText
              tag="span"
              initialValue={content.phone}
              onSave={(val) => handleSave('phone', val)}
              isEditable={isEditable}
            />
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 {content.company_name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;