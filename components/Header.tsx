import React from 'react';
import { SalesAgent, AppNotification } from '../types';
import { MOCK_AGENTS } from '../services/mockData';
import { NotificationBell } from './NotificationBell';

interface HeaderProps {
    currentUser: SalesAgent;
    onUserChange: (user: SalesAgent) => void;
    notifications: AppNotification[];
    onMarkAsRead: (notificationId: string) => void;
    onViewCase: (caseId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentUser, onUserChange, notifications, onMarkAsRead, onViewCase }) => {

    const handleSelectUser = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedAgent = MOCK_AGENTS.find(agent => agent.id === e.target.value);
        if (selectedAgent) {
            onUserChange(selectedAgent);
        }
    };
    
    return (
        <header className="bg-base-200 p-2 rounded-lg shadow-md flex justify-between items-center">
            <div className="flex items-center gap-4">
                <span className="font-semibold text-white">Vista de Operador:</span>
                 <select 
                    className="select select-bordered select-sm"
                    value={currentUser.id}
                    onChange={handleSelectUser}
                >
                    {MOCK_AGENTS.map(agent => (
                        <option key={agent.id} value={agent.id}>{agent.name}</option>
                    ))}
                </select>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                     <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-8 h-8 rounded-full" />
                     <span className="font-semibold text-white">{currentUser.name}</span>
                </div>
                 <NotificationBell 
                    notifications={notifications}
                    onMarkAsRead={onMarkAsRead}
                    onViewCase={onViewCase}
                />
            </div>
        </header>
    );
};
