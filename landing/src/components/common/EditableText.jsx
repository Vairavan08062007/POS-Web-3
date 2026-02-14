import React, { useState, useEffect } from 'react';
import './EditableText.css';

const EditableText = ({
    initialValue,
    onSave,
    isEditable = false,
    tag: Tag = 'div',
    className = '',
    type = 'text',
    ...props
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(initialValue);

    useEffect(() => {
        setValue(initialValue);
    }, [initialValue]);

    const handleBlur = () => {
        setIsEditing(false);
        if (value !== initialValue) {
            onSave(value);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && type !== 'textarea') {
            handleBlur();
        }
    };

    if (!isEditable) {
        return <Tag className={className} {...props}>{value}</Tag>;
    }

    if (isEditing) {
        return type === 'textarea' ? (
            <textarea
                className={`editable-input ${className}`}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={handleBlur}
                autoFocus
            />
        ) : (
            <input
                type="text"
                className={`editable-input ${className}`}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
                autoFocus
            />
        );
    }

    return (
        <Tag
            className={`editable-element ${className}`}
            onClick={() => setIsEditing(true)}
            title="Click to edit"
            {...props}
        >
            {value}
            <span className="edit-icon">✏️</span>
        </Tag>
    );
};

export default EditableText;
