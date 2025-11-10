import React, { useState, useMemo } from 'react';
import { Case, SummaryStats, CaseStatus, Priority, SalesAgent, AppNotification } from '../types';
import { MOCK_CASES, MOCK_AGENTS } from '../services/mockData';
import { SummaryWidget } from './SummaryWidget';
import { CaseCard } from './LeadCard';
import { FilterControls } from './FilterControls';
import { BriefcaseIcon, CheckCircleIcon, FolderOpenIcon, ExclamationIcon, PlusIcon, ChartBarIcon, CalendarIcon, BellIcon, TruckIcon } from './Icons';
import { CaseDetailModal } from './LeadDetailModal';
import { NewCaseModal } from './NewLeadModal';
import { Notification as ToastNotification } from './Notification'; // Renamed to avoid conflict
import { generateWeeklyInsight } from '../services/geminiService';
import { STATUS_COLORS, PRIORITY_COLORS } from '../constants';
import { Header } from './Header';


// Component for displaying a single chart
const StatChart: React.FC<{ title: string; data: { label: string; value: number; color: string }[] }> = ({ title, data }) => {
    const maxValue = Math.max(...data.map(d => d.value), 1);
    return (
        <div>
            <h4 className="font-bold mb-2 text-white">{title}</h4>
            <div className="space-y-2">
                {data.map(item => (
                    <div key={item.label} className="flex items-center gap-2 text-sm">
                        <span className="w-24 text-gray-400 truncate">{item.label}</span>
                        <div className="flex-grow bg-base-100 rounded-full h-4">
                            <div
                                className={`${item.color} h-4 rounded-full transition-all duration-500`}
                                style={{ width: `${(item.value / maxValue) * 100}%` }}
                            ></div>
                        </div>
                        <span className="w-8 text-right font-semibold text-white">{item.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// Main component for the new insights section
interface InsightsProps {
    cases: Case[];
    insight: string;
    onGenerateInsight: () => void;
    isGenerating: boolean;
}

const Insights: React.FC<InsightsProps> = ({ cases, insight, onGenerateInsight, isGenerating }) => {
    const statusData = useMemo(() => {
        const counts = cases.reduce((acc, c) => {
            acc[c.status] = (acc[c.status] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([label, value]) => ({
            label,
            value,
            color: STATUS_COLORS[label as keyof typeof STATUS_COLORS] || 'bg-gray-500'
        }));
    }, [cases]);

    const priorityData = useMemo(() => {
        const counts = cases.reduce((acc, c) => {
            acc[c.priority] = (acc[c.priority] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([label, value]) => ({
            label,
            value,
            color: PRIORITY_COLORS[label as keyof typeof PRIORITY_COLORS] || 'bg-gray-500'
        }));
    }, [cases]);

    return (
        <div className="bg-base-200 p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><ChartBarIcon /> Estadísticas e Información con IA</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                    <StatChart title="Casos por Estado" data={statusData} />
                </div>
                <div className="md:col-span-1">
                    <StatChart title="Casos por Prioridad" data={priorityData} />
                </div>
                <div className="md:col-span-1 flex flex-col">
                    <h4 className="font-bold mb-2 text-white">Análisis Estratégico Semanal</h4>
                    {insight ? (
                        <blockquote className="p-3 bg-primary/20 rounded-lg text-sm border-l-4 border-primary italic">
                            {insight}
                        </blockquote>
                    ) : (
                         <p className="text-sm text-gray-400 flex-grow">Haz clic para generar un análisis de los casos actuales con IA.</p>
                    )}
                     <button
                        className={`btn btn-secondary btn-sm mt-4 ${isGenerating ? 'loading' : ''}`}
                        onClick={onGenerateInsight}
                        disabled={isGenerating}
                    >
                        {isGenerating ? 'Analizando...' : (insight ? 'Regenerar Análisis' : 'Generar Análisis')}
                    </button>
                </div>
            </div>
        </div>
    );
};

// New Component for Upcoming Appointments & Tasks
const AppointmentsWidget: React.FC<{ cases: Case[], onViewDetails: (caseData: Case) => void }> = ({ cases, onViewDetails }) => {
    const upcomingAppointments = useMemo(() => {
        return cases
            .filter(c => c.status === 'Citado' && c.appointmentDate && new Date(c.appointmentDate) > new Date())
            .sort((a, b) => new Date(a.appointmentDate!).getTime() - new Date(b.appointmentDate!).getTime());
    }, [cases]);

    if (upcomingAppointments.length === 0) {
        return null; // Don't render if there are no upcoming appointments
    }

    return (
        <div className="bg-base-200 p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><CalendarIcon /> Próximas Citas y Tareas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcomingAppointments.map(c => (
                    <div key={c.id} className="bg-base-100 p-4 rounded-lg border border-primary/50">
                        <p className="font-bold text-white">{c.clientName}</p>
                        <p className="text-sm text-gray-300 mb-2">{c.title}</p>
                        <p className="text-sm font-semibold text-primary mb-3">
                            {new Date(c.appointmentDate!).toLocaleString('es-ES', { dateStyle: 'full', timeStyle: 'short' })}
                        </p>
                        <div className="space-y-2 text-sm">
                             <div className="flex items-center gap-2 text-orange-400">
                                <BellIcon className="w-4 h-4" />
                                <span>Recordatorio de Franco (1h antes)</span>
                            </div>
                            <div className={`flex items-center gap-2 ${c.uberRequested ? 'text-green-400' : 'text-gray-500'}`}>
                                <TruckIcon className="w-4 h-4" />
                                <span>{c.uberRequested ? 'Uber Solicitado' : 'Uber no solicitado'}</span>
                            </div>
                        </div>
                         <button onClick={() => onViewDetails(c)} className="btn btn-xs btn-outline btn-primary mt-3 w-full">
                            Ver Detalles del Caso
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};


export const Dashboard: React.FC = () => {
    const [cases, setCases] = useState<Case[]>(MOCK_CASES);
    const [selectedCase, setSelectedCase] = useState<Case | null>(null);
    const [isNewCaseModalOpen, setIsNewCaseModalOpen] = useState(false);
    
    // Filter states
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<CaseStatus | 'all'>('all');
    const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');
    
    // Notification state
    const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

    // AI Insight state
    const [weeklyInsight, setWeeklyInsight] = useState<string>('');
    const [isGeneratingInsight, setIsGeneratingInsight] = useState<boolean>(false);

    // User simulation and in-app notifications
    const [currentUser, setCurrentUser] = useState<SalesAgent>(MOCK_AGENTS[0]);
    const [notifications, setNotifications] = useState<AppNotification[]>([]);

    const showToast = (message: string, type: 'success' | 'error') => {
        setToast({ message, type });
    };

    const handleAddNotification = (recipientId: string, message: string, caseId: string) => {
        const newNotification: AppNotification = {
            id: `notif-${Date.now()}`,
            recipientId,
            message,
            caseId,
            read: false,
            date: new Date().toISOString(),
        };
        setNotifications(prev => [newNotification, ...prev]);
    };

    const handleMarkNotificationAsRead = (notificationId: string) => {
        setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, read: true } : n));
    };

    const filteredCases = useMemo(() => {
        return cases.filter(c => {
            const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                c.clientName.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
            const matchesPriority = priorityFilter === 'all' || c.priority === priorityFilter;
            return matchesSearch && matchesStatus && matchesPriority;
        });
    }, [cases, searchQuery, statusFilter, priorityFilter]);

    const summaryStats: SummaryStats = useMemo(() => {
        return {
            totalCases: cases.length,
            openCases: cases.filter(c => ['Abierto', 'En Progreso', 'Citado'].includes(c.status)).length,
            closedCases: cases.filter(c => ['Cerrado', 'Cliente Confirmado'].includes(c.status)).length,
            highPriority: cases.filter(c => c.priority === 'Alta').length
        };
    }, [cases]);

    const handleViewDetails = (caseData: Case) => {
        setSelectedCase(caseData);
    };
    
    const handleCloseDetails = () => {
        setSelectedCase(null);
    };

    const handleAddNewCase = (newCase: Omit<Case, 'id' | 'createdDate'>) => {
        const fullNewCase: Case = {
            ...newCase,
            id: `case${cases.length + 1}`,
            createdDate: new Date().toISOString().split('T')[0],
        };
        setCases(prevCases => [fullNewCase, ...prevCases]);
        setIsNewCaseModalOpen(false);
        showToast('¡Caso añadido correctamente!', 'success');
        // Notify the assigned agent
        if (fullNewCase.assignedAgent.id !== currentUser.id) {
             handleAddNotification(fullNewCase.assignedAgent.id, `Se te ha asignado un nuevo caso: "${fullNewCase.title}"`, fullNewCase.id);
        }
    };

    const handleUpdateCase = (updatedCase: Case) => {
        const originalCase = cases.find(c => c.id === updatedCase.id);

        setCases(prevCases => 
            prevCases.map(c => (c.id === updatedCase.id ? updatedCase : c))
        );
        showToast(`Caso actualizado.`, 'success');

        // If agent was changed, send a notification
        if (originalCase && originalCase.assignedAgent.id !== updatedCase.assignedAgent.id) {
            handleAddNotification(updatedCase.assignedAgent.id, `Te han reasignado el caso: "${updatedCase.title}"`, updatedCase.id);
            showToast(`Notificación enviada a ${updatedCase.assignedAgent.name}.`, 'success');
        }
    };

    const handleGenerateInsight = async () => {
        setIsGeneratingInsight(true);
        setWeeklyInsight('');
        try {
            const insight = await generateWeeklyInsight(cases);
            setWeeklyInsight(insight);
            showToast("¡Análisis semanal generado!", 'success');
        } catch (e) {
            showToast(e instanceof Error ? e.message : 'Ocurrió un error desconocido.', 'error');
        } finally {
            setIsGeneratingInsight(false);
        }
    };
    
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            {toast && <ToastNotification message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            
            <Header
                currentUser={currentUser}
                onUserChange={setCurrentUser}
                notifications={notifications.filter(n => n.recipientId === currentUser.id)}
                onMarkAsRead={handleMarkNotificationAsRead}
                onViewCase={(caseId) => {
                    const caseToView = cases.find(c => c.id === caseId);
                    if (caseToView) handleViewDetails(caseToView);
                }}
            />

            <div className="flex justify-between items-center mb-6 mt-4">
                 <h1 className="text-3xl font-bold text-white">Panel de Gestión de Casos</h1>
                 <button className="btn btn-primary" onClick={() => setIsNewCaseModalOpen(true)}>
                    <PlusIcon />
                    Nuevo Caso
                 </button>
            </div>

            {/* Summary Widgets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <SummaryWidget title="Casos Totales" value={summaryStats.totalCases} icon={<BriefcaseIcon />} />
                <SummaryWidget title="Casos Abiertos" value={summaryStats.openCases} icon={<FolderOpenIcon />} className="text-blue-400" />
                <SummaryWidget title="Casos Cerrados/Confirmados" value={summaryStats.closedCases} icon={<CheckCircleIcon />} className="text-green-400" />
                <SummaryWidget title="Prioridad Alta" value={summaryStats.highPriority} icon={<ExclamationIcon />} className="text-red-400" />
            </div>

            <div className="grid grid-cols-1 gap-6 mb-6">
                 {/* Appointments Widget */}
                <AppointmentsWidget cases={cases} onViewDetails={handleViewDetails} />
                {/* Insights Component */}
                <Insights
                    cases={cases}
                    insight={weeklyInsight}
                    onGenerateInsight={handleGenerateInsight}
                    isGenerating={isGeneratingInsight}
                />
            </div>

            {/* Filters */}
            <FilterControls
                onSearch={setSearchQuery}
                onStatusChange={setStatusFilter}
                onPriorityChange={setPriorityFilter}
                searchQuery={searchQuery}
                statusFilter={statusFilter}
                priorityFilter={priorityFilter}
            />
            
            {/* Case List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCases.map(caseData => (
                    <CaseCard key={caseData.id} caseData={caseData} onViewDetails={handleViewDetails} />
                ))}
            </div>

            {filteredCases.length === 0 && (
                <div className="text-center py-10">
                    <p className="text-lg text-gray-400">No se encontraron casos que coincidan con tus criterios.</p>
                </div>
            )}
            
            {/* Modals */}
            {selectedCase && <CaseDetailModal caseData={selectedCase} onClose={handleCloseDetails} onUpdate={handleUpdateCase} showNotification={showToast} />}
            {isNewCaseModalOpen && <NewCaseModal onClose={() => setIsNewCaseModalOpen(false)} onSave={handleAddNewCase} showNotification={showToast} />}
        </div>
    );
};
