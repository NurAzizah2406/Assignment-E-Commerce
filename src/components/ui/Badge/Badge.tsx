import React from 'react';
import './Badge.css';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'rank';
    size?: 'sm' | 'md';
    rank?: 1 | 2 | 3;
}

const Badge: React.FC<BadgeProps> = ({
    children,
    variant = 'neutral',
    size = 'sm',
    rank,
}) => {
    const rankClass = rank ? `rank-${rank}` : '';

    return (
        <span className={`ui-badge ui-badge--${variant} ui-badge--${size} ${rankClass}`}>
            {children}
        </span>
    );
};

export default Badge;
