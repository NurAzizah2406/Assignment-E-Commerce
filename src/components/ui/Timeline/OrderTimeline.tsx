import React from 'react';
import { CheckCircle2, Clock, Package, Truck } from 'lucide-react';
import './OrderTimeline.css';

interface TimelineStep {
    status: string;
    date: string;
    isCompleted: boolean;
    isActive: boolean;
}

interface OrderTimelineProps {
    steps: TimelineStep[];
}

const OrderTimeline: React.FC<OrderTimelineProps> = ({ steps }) => {
    const getIcon = (status: string) => {
        switch (status.toLowerCase()) {
            case 'processing': return <Clock size={20} />;
            case 'shipped': return <Truck size={20} />;
            case 'delivered': return <Package size={20} />;
            case 'completed': return <CheckCircle2 size={20} />;
            default: return <Clock size={20} />;
        }
    };

    return (
        <div className="order-timeline">
            {steps.map((step, index) => (
                <div
                    key={index}
                    className={`timeline-step ${step.isCompleted ? 'completed' : ''} ${step.isActive ? 'active' : ''}`}
                >
                    <div className="timeline-marker">
                        <div className="marker-icon">
                            {getIcon(step.status)}
                        </div>
                        {index < steps.length - 1 && <div className="marker-line"></div>}
                    </div>
                    <div className="timeline-content">
                        <h4 className="step-status">{step.status}</h4>
                        <p className="step-date">{step.date}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default OrderTimeline;
