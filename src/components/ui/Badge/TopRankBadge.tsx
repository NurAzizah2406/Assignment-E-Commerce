import React from 'react';
import { Medal } from 'lucide-react';
import './TopRankBadge.css';

interface TopRankBadgeProps {
    rank: 1 | 2 | 3;
}

const TopRankBadge: React.FC<TopRankBadgeProps> = ({ rank }) => {
    const rankLabels = {
        1: 'GOLD',
        2: 'SILVER',
        3: 'BRONZE'
    };

    return (
        <div className={`top-rank-badge rank-${rank}`}>
            <Medal size={16} />
            <span>#{rank} {rankLabels[rank]}</span>
        </div>
    );
};

export default TopRankBadge;
