
import { CaseStatus, Priority } from './types';

export const CASE_STATUSES: CaseStatus[] = ['Abierto', 'En Progreso', 'Citado', 'Cliente Confirmado', 'Cerrado', 'Pendiente'];
export const PRIORITIES: Priority[] = ['Alta', 'Media', 'Baja'];

export const STATUS_COLORS: Record<CaseStatus, string> = {
    'Abierto': 'bg-blue-500',
    'En Progreso': 'bg-yellow-500',
    'Citado': 'bg-purple-500',
    'Cliente Confirmado': 'bg-teal-500',
    'Cerrado': 'bg-green-500',
    'Pendiente': 'bg-gray-500',
};

export const PRIORITY_COLORS: Record<Priority, string> = {
    'Alta': 'bg-red-500',
    'Media': 'bg-orange-500',
    'Baja': 'bg-green-500',
};