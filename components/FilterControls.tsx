
import React from 'react';
import { CASE_STATUSES, PRIORITIES } from '../constants';
import { CaseStatus, Priority } from '../types';
import { SearchIcon } from './Icons';

interface FilterControlsProps {
    onSearch: (query: string) => void;
    onStatusChange: (status: CaseStatus | 'all') => void;
    onPriorityChange: (priority: Priority | 'all') => void;
    searchQuery: string;
    statusFilter: CaseStatus | 'all';
    priorityFilter: Priority | 'all';
}

export const FilterControls: React.FC<FilterControlsProps> = ({
    onSearch,
    onStatusChange,
    onPriorityChange,
    searchQuery,
    statusFilter,
    priorityFilter
}) => {
    return (
        <div className="bg-base-200 p-4 rounded-lg shadow-md mb-6 flex flex-col sm:flex-row items-center gap-4">
            <div className="relative flex-grow w-full sm:w-auto">
                <input
                    type="text"
                    placeholder="Buscar casos por título o cliente..."
                    className="input input-bordered w-full pl-10"
                    value={searchQuery}
                    onChange={(e) => onSearch(e.target.value)}
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <SearchIcon />
                </div>
            </div>
            <div className="flex gap-4 w-full sm:w-auto">
                 <select
                    className="select select-bordered w-full sm:w-auto"
                    value={statusFilter}
                    onChange={(e) => onStatusChange(e.target.value as CaseStatus | 'all')}
                >
                    <option value="all">Todos los Estados</option>
                    {CASE_STATUSES.map(status => (
                        <option key={status} value={status}>{status}</option>
                    ))}
                </select>
                <select
                    className="select select-bordered w-full sm:w-auto"
                    value={priorityFilter}
                    onChange={(e) => onPriorityChange(e.target.value as Priority | 'all')}
                >
                    <option value="all">Todas las Prioridades</option>
                    {PRIORITIES.map(priority => (
                        <option key={priority} value={priority}>{priority}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};