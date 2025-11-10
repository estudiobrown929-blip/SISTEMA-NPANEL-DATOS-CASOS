import React from 'react';
import { AppNotification } from '../types';
import { BellIcon } from './Icons';

interface NotificationBellProps {
    notifications: AppNotification[];
    onMarkAsRead: (notificationId: string) => void;
    onViewCase: (caseId: string) => void;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({ notifications, onMarkAsRead, onViewCase }) => {
    const unreadCount = notifications.filter(n => !n.read).length;

    const handleNotificationClick = (notification: AppNotification) => {
        if (!notification.read) {
            onMarkAsRead(notification.id);
        }
        if (notification.caseId) {
            onViewCase(notification.caseId);
        }
    };

    return (
        <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle">
                <div className="indicator">
                    <BellIcon className="h-6 w-6 text-white" />
                    {unreadCount > 0 && (
                        <span className="badge badge-xs badge-primary indicator-item">{unreadCount}</span>
                    )}
                </div>
            </label>
            <div tabIndex={0} className="mt-3 card card-compact dropdown-content w-80 bg-base-100 shadow">
                <div className="card-body">
                    <h3 className="font-bold text-lg">{unreadCount > 0 ? `${unreadCount} Notificaciones Nuevas` : 'Sin Notificaciones Nuevas'}</h3>
                    <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                             <p className="text-sm text-gray-400 p-4 text-center">No tienes notificaciones.</p>
                        ) : (
                            <ul className="menu p-0">
                                {notifications.map(n => (
                                    <li key={n.id} className={`${n.read ? 'opacity-60' : ''}`}>
                                        <a onClick={() => handleNotificationClick(n)} className="whitespace-normal">
                                            <div className="flex flex-col w-full">
                                                <p className="text-sm font-semibold">{n.message}</p>
                                                <p className="text-xs text-gray-400 mt-1">
                                                    {new Date(n.date).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
