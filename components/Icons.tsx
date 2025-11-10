import React from 'react';

export const BriefcaseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

export const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const FolderOpenIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
    </svg>
);

export const ExclamationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

export const PlusIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
);

export const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

export const ChartBarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0h6m6 0v-6a2 2 0 00-2-2h-2a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2z" />
    </svg>
);

export const WhatsAppIcon: React.FC<{className?: string}> = ({ className = "h-6 w-6"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.61 15.35 3.48 16.81L2 22L7.33 20.48C8.75 21.3 10.36 21.82 12.04 21.82C17.5 21.82 21.95 17.37 21.95 11.91C21.95 6.45 17.5 2 12.04 2M12.04 20.13C10.56 20.13 9.12 19.68 7.89 18.83L7.54 18.6L4.85 19.3L5.59 16.7L5.37 16.35C4.45 15.03 3.96 13.5 3.96 11.91C3.96 7.42 7.6 3.78 12.04 3.78C16.48 3.78 20.13 7.42 20.13 11.91C20.13 16.4 16.49 20.13 12.04 20.13M17.41 14.26C17.16 14.95 16.14 15.44 15.54 15.53C15.04 15.6 14.41 15.62 13.91 15.45C13.31 15.25 12.63 14.95 11.83 14.22C10.88 13.34 10.21 12.28 9.97 11.85C9.73 11.42 9.54 11.12 9.54 10.81C9.54 10.5 9.46 10.23 9.27 10.04C9.08 9.85 8.84 9.7 8.56 9.54C8.28 9.38 8.02 9.37 7.78 9.37C7.54 9.37 7.27 9.38 7.04 9.59C6.81 9.8 6.5 10.15 6.5 10.84C6.5 11.53 7.04 12.18 7.18 12.35C7.32 12.52 8.35 14.15 9.99 14.9C11.63 15.64 12.33 15.93 12.78 16.09C13.46 16.32 13.97 16.29 14.36 16.2C14.81 16.12 15.74 15.58 15.98 14.91C16.22 14.24 16.22 13.69 16.16 13.58C16.1 13.47 15.94 13.38 15.7 13.21C15.46 13.04 14.65 12.63 14.43 12.54C14.2 12.45 14.04 12.4 13.89 12.64C13.73 12.88 13.33 13.37 13.2 13.53C13.08 13.7 12.95 13.73 12.71 13.56C12.47 13.39 11.82 13.16 11.04 12.45C10.42 11.88 9.99 11.14 9.87 10.89C9.75 10.64 9.86 10.5 9.98 10.38C10.09 10.27 10.23 10.08 10.37 9.94C10.51 9.8 10.58 9.69 10.72 9.5C10.86 9.31 10.8 9.16 10.74 9.05C10.68 8.94 10.23 7.73 10.04 7.26C9.85 6.79 9.66 6.81 9.54 6.81C9.41 6.81 9.15 6.81 8.93 6.81C8.71 6.81 8.39 6.89 8.12 7.16C7.85 7.43 7.31 7.92 7.31 8.78C7.31 9.64 8.12 10.45 8.24 10.59C8.38 10.75 9.35 12.23 10.89 13.01C12.43 13.79 13.12 14.08 13.56 14.24C14.19 14.45 14.65 14.43 14.99 14.35C15.39 14.26 16.23 13.74 16.45 13.12C16.67 12.5 16.67 11.99 16.61 11.88C16.55 11.77 16.4 11.68 16.18 11.53C15.96 11.38 15.16 10.97 14.93 10.88C14.71 10.79 14.55 10.75 14.39 10.99C14.23 11.23 13.84 11.72 13.71 11.88C13.59 12.06 13.46 12.09 13.22 11.92C12.98 11.75 12.33 11.52 11.55 10.81C10.93 10.24 10.5 9.5 10.38 9.25C10.26 9 10.38 8.86 10.49 8.75C10.58 8.65 10.7 8.5 10.82 8.38C10.94 8.26 11.01 8.15 11.15 7.96C11.29 7.77 11.23 7.62 11.17 7.51C11.11 7.4 10.66 6.19 10.47 5.72C10.28 5.25 10.09 5.27 9.97 5.27C9.84 5.27 9.58 5.27 9.36 5.27C9.14 5.27 8.82 5.35 8.55 5.62C8.28 5.89 7.74 6.38 7.74 7.24C7.74 8.1 8.55 8.91 8.67 9.05C8.81 9.21 9.78 10.69 11.32 11.47C12.86 12.25 13.55 12.54 13.99 12.7C14.62 12.91 15.08 12.89 15.42 12.81C15.82 12.72 16.66 12.2 16.88 11.58C17.1 10.96 17.1 10.45 17.04 10.34C16.98 10.23 16.4 11.68 16.18 11.53C15.96 11.38 15.16 10.97 14.93 10.88C14.71 10.79 14.55 10.75 14.39 10.99C14.23 11.23 13.84 11.72 13.71 11.88C13.59 12.06 13.46 12.09 13.22 11.92C12.98 11.75 12.33 11.52 11.55 10.81C10.93 10.24 10.5 9.5 10.38 9.25C10.26 9 10.38 8.86 10.49 8.75C10.58 8.65 10.7 8.5 10.82 8.38C10.94 8.26 11.01 8.15 11.15 7.96C11.29 7.77 11.23 7.62 11.17 7.51C11.11 7.4 10.66 6.19 10.47 5.72C10.28 5.25 10.09 5.27 9.97 5.27C9.84 5.27 9.58 5.27 9.36 5.27C9.14 5.27 8.82 5.35 8.55 5.62C8.28 5.89 7.74 6.38 7.74 7.24C7.74 8.1 8.55 8.91 8.67 9.05C8.81 9.21 9.78 10.69 11.32 11.47C12.86 12.25 13.55 12.54 13.99 12.7C14.62 12.91 15.08 12.89 15.42 12.81C15.82 12.72 16.66 12.2 16.88 11.58C17.1 10.96 17.1 10.45 17.04 10.34C16.98 10.23 16.83 10.14 16.61 10C16.39 9.86 15.59 9.45 15.36 9.36C15.14 9.27 14.98 9.23 14.82 9.47C14.66 9.71 14.27 10.2 14.14 10.36C14.02 10.54 13.89 10.57 13.65 10.4C13.41 10.23 12.76 10 11.98 9.29C11.33 8.7 10.88 8 10.76 7.75C10.64 7.5 10.76 7.36 10.87 7.25C10.98 7.14 11.12 6.97 11.26 6.83C11.4 6.69 11.47 6.58 11.61 6.39C11.75 6.2 11.69 6.05 11.63 5.94C11.57 5.83 11.12 4.62 10.93 4.15C10.74 3.68 10.55 3.7 10.43 3.7C10.3 3.7 10.04 3.7 9.82 3.7C9.6 3.7 9.28 3.78 9.01 4.05C8.74 4.32 8.2 4.81 8.2 5.67C8.2 6.53 9.01 7.34 9.13 7.48C9.27 7.64 10.69 7.5 12.23 8.28C13.77 9.06 14.46 9.35 14.9 9.51C15.53 9.72 15.99 9.7 16.33 9.62C16.73 9.53 17.57 9.01 17.79 8.39C18.01 7.77 18.01 7.26 17.95 7.15C17.89 7.04 17.74 6.95 17.52 6.8C17.3 6.66 16.5 6.25 16.27 6.16C16.04 6.07 15.88 6.03 15.73 6.27C15.57 6.51 15.17 7 15.04 7.16C14.92 7.34 14.79 7.37 14.55 7.2C14.31 7.03 13.66 6.8 12.88 6.09C12.23 5.5 11.78 4.76 11.66 4.51C11.54 4.26 11.66 4.12 11.77 4.01C11.86 3.91 12 3.74 12.12 3.62C12.24 3.5 12.31 3.39 12.45 3.2C12.59 3.01 12.53 2.86 12.47 2.75C12.41 2.64 11.96 1.43 11.77 0.96C11.58 0.49 11.39 0.51 11.27 0.51C11.14 0.51 10.88 0.51 10.66 0.51Z" />
    </svg>
);


export const UsersIcon: React.FC<{className?: string}> = ({ className = "h-6 w-6"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

export const CalendarIcon: React.FC<{className?: string}> = ({ className = "h-6 w-6"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

export const BellIcon: React.FC<{className?: string}> = ({ className = "h-6 w-6"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
);

export const TruckIcon: React.FC<{className?: string}> = ({ className = "h-6 w-6"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h8a1 1 0 001-1z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h8a1 1 0 001-1z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16h2a1 1 0 001-1V7.172a2 2 0 00-.586-1.414l-2.414-2.414A2 2 0 0015.586 3H13v3M17 16v2" />
    </svg>
);