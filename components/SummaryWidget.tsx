
import React from 'react';

interface SummaryWidgetProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    className?: string;
}

export const SummaryWidget: React.FC<SummaryWidgetProps> = ({ title, value, icon, className = '' }) => {
    return (
        <div className={`bg-base-200 p-4 rounded-lg shadow-lg flex items-center transition-all duration-300 hover:bg-base-300 ${className}`}>
            <div className="p-3 bg-base-100 rounded-full">
                {icon}
            </div>
            <div className="ml-4">
                <p className="text-sm text-base-content font-medium">{title}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
            </div>
        </div>
    );
};
