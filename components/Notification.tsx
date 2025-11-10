// FIX: Created a reusable Notification component.
import React, { useEffect } from 'react';

interface NotificationProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export const Notification: React.FC<NotificationProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000); // Auto-close after 5 seconds

    return () => clearTimeout(timer);
  }, [onClose]);

  const baseClasses = "fixed top-5 right-5 p-4 rounded-lg shadow-lg text-white transition-all duration-300 z-50 flex items-center gap-4";
  const typeClasses = type === 'success' 
    ? "bg-green-600" 
    : "bg-red-600";

  if (!message) return null;

  return (
    <div className={`${baseClasses} ${typeClasses}`}>
      <span>{message}</span>
      <button onClick={onClose} className="text-xl font-bold leading-none hover:text-base-200">&times;</button>
    </div>
  );
};
