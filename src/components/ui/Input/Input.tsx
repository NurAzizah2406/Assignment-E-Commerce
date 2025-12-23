import React from 'react';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    leftIcon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
    label,
    error,
    helperText,
    leftIcon,
    className = '',
    id,
    ...props
}) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`ui-input-group ${error ? 'has-error' : ''} ${className}`}>
            {label && (
                <label htmlFor={inputId} className="ui-input-label">
                    {label}
                </label>
            )}
            <div className="ui-input-wrapper">
                {leftIcon && <span className="ui-input-icon--left">{leftIcon}</span>}
                <input
                    id={inputId}
                    className={`ui-input ${leftIcon ? 'with-left-icon' : ''}`}
                    {...props}
                />
            </div>
            {(error || helperText) && (
                <span className={`ui-input-message ${error ? 'error' : 'helper'}`}>
                    {error || helperText}
                </span>
            )}
        </div>
    );
};

export default Input;
