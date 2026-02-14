import React, { useState, useEffect } from 'react';
import './Features.css';
import api from '../services/api';
import EditableText from './common/EditableText';

function Features({ isEditable = false, onContentSave }) {
  const [content, setContent] = useState({});
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await api.get('/sections/features/content');
      if (response.data) {
        setContent(response.data);

        // Reconstruct features array from flat KV pairs
        const loadedFeatures = [];
        for (let i = 1; i <= 8; i++) {
          if (response.data[`feature_${i}_title`]) {
            loadedFeatures.push({
              id: i,
              title: response.data[`feature_${i}_title`],
              description: response.data[`feature_${i}_desc`],
              icon: response.data[`feature_${i}_icon`] || '✨'
            });
          }
        }
        setFeatures(loadedFeatures);
      }
    } catch (error) {
      console.error("Failed to fetch features content", error);
    }
  };

  const handleSave = (key, value) => {
    setContent(prev => ({ ...prev, [key]: value }));
    if (onContentSave) {
      onContentSave(key, value);
    }
  };

  return (
    <section className="features" id="features">
      <div className="container">
        <EditableText
          tag="h2"
          initialValue={content.section_title || 'Powerful Features for Your Business'}
          onSave={(val) => handleSave('section_title', val)}
          isEditable={isEditable}
        />
        <EditableText
          tag="p"
          className="section-subtitle"
          initialValue={content.section_subtitle || 'Everything you need to run your business efficiently'}
          onSave={(val) => handleSave('section_subtitle', val)}
          isEditable={isEditable}
          type="textarea"
        />
        <div className="features-grid">
          {features.length > 0 ? features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <EditableText
                  tag="span"
                  initialValue={feature.icon}
                  onSave={(val) => handleSave(`feature_${feature.id}_icon`, val)}
                  isEditable={isEditable}
                />
              </div>
              <EditableText
                tag="h3"
                initialValue={feature.title}
                onSave={(val) => handleSave(`feature_${feature.id}_title`, val)}
                isEditable={isEditable}
              />
              <EditableText
                tag="p"
                initialValue={feature.description}
                onSave={(val) => handleSave(`feature_${feature.id}_desc`, val)}
                isEditable={isEditable}
                type="textarea"
              />
            </div>
          )) : (
            <p>Loading features...</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Features;