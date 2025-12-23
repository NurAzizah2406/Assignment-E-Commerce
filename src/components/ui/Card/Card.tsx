import React from 'react';
import './Card.css';

interface CardProps {
    children: React.ReactNode;
    title?: string;
    footer?: React.ReactNode;
    className?: string;
    noPadding?: boolean;
}

const Card: React.FC<CardProps> = ({
    children,
    title,
    footer,
    className = '',
    noPadding = false,
}) => {
    return (
        <div className={`ui-card ${className}`}>
            {title && (
                <div className="ui-card__header">
                    <h3 className="ui-card__title">{title}</h3>
                </div>
            )}
            <div className={`ui-card__body ${noPadding ? 'no-padding' : ''}`}>
                {children}
            </div>
            {footer && <div className="ui-card__footer">{footer}</div>}
        </div>
    );
};

export default Card;
