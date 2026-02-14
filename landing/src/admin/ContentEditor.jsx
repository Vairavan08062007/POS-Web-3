import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './ContentEditor.css';

const ContentEditor = ({ sectionKey, onBack }) => {
    const [content, setContent] = useState({});
    const [loading, setLoading] = useState(true);
    const [activeField, setActiveField] = useState(null);

    useEffect(() => {
        fetchContent();
    }, [sectionKey]);

    const fetchContent = async () => {
        try {
            const response = await api.get(`/sections/${sectionKey}/content`);
            setContent(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch content", error);
            setLoading(false);
        }
    };

    const handleUpdate = async (key, value) => {
        try {
            // Optimistic update
            setContent(prev => ({ ...prev, [key]: value }));

            await api.put(`/sections/${sectionKey}/content?key=${key}`, {
                value: value
            });

            setActiveField(null); // Exit edit mode for this field
        } catch (error) {
            console.error("Failed to update content", error);
            fetchContent(); // Revert on error
        }
    };

    if (loading) return <div>Loading Editor...</div>;

    return (
        <div className="content-editor">
            <button className="back-btn" onClick={onBack}>← Back to Dashboard</button>
            <h2>Editing: {sectionKey.toUpperCase()}</h2>

            <div className="editor-form">
                {Object.keys(content).length === 0 ? (
                    <p>No editable content found for this section. (Backend might need seeding)</p>
                ) : (
                    Object.entries(content).map(([key, value]) => (
                        <div key={key} className="form-group">
                            <label>{key.replace(/_/g, ' ').toUpperCase()}</label>
                            <div className="input-group">
                                <input
                                    type="text"
                                    value={value}
                                    onChange={(e) => setContent({ ...content, [key]: e.target.value })}
                                    onBlur={(e) => handleUpdate(key, e.target.value)}
                                />
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="preview-note">
                <p>Changes are saved automatically as you type (on blur).</p>
            </div>
        </div>
    );
};

export default ContentEditor;
