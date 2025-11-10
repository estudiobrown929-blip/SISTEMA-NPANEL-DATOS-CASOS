import React, { useState } from 'react';
import { Case, CaseStatus, Priority } from '../types';
import { STATUS_COLORS, PRIORITY_COLORS, CASE_STATUSES, PRIORITIES } from '../constants';
import { summarizeCaseNotes } from '../services/geminiService';
import { MOCK_AGENTS } from '../services/mockData';
import { WhatsAppIcon, UsersIcon, CalendarIcon } from './Icons';

interface CaseDetailModalProps {
    caseData: Case;
    onClose: () => void;
    onUpdate: (updatedCase: Case) => void;
    showNotification: (message: string, type: 'success' | 'error') => void;
}

export const CaseDetailModal: React.FC<CaseDetailModalProps> = ({ caseData, onClose, onUpdate, showNotification }) => {
    const [editableCase, setEditableCase] = useState<Case>(caseData);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const [aiSummary, setAiSummary] = useState('');

    const handleSummarize = async () => {
        setIsSummarizing(true);
        try {
            const summary = await summarizeCaseNotes(editableCase.notes);
            setAiSummary(summary);
            showNotification('¡Resumen con IA generado correctamente!', 'success');
        } catch(e) {
            showNotification(e instanceof Error ? e.message : 'Ocurrió un error desconocido.', 'error');
        } finally {
            setIsSummarizing(false);
        }
    };
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        
        if (type === 'checkbox') {
            const { checked } = e.target as HTMLInputElement;
            setEditableCase(prev => ({ ...prev, [name]: checked }));
        } else {
            setEditableCase(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleAgentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const agent = MOCK_AGENTS.find(a => a.id === e.target.value);
        if (agent) {
            setEditableCase(prev => ({ ...prev, assignedAgent: agent }));
        }
    };

    const handleUpdate = () => {
        onUpdate(editableCase);
        onClose();
    };

    return (
        <div className="modal modal-open">
            <div className="modal-box w-11/12 max-w-3xl">
                <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                
                <h3 className="font-bold text-2xl">{editableCase.title}</h3>
                <p className="text-base-content">Cliente: {editableCase.clientName}</p>
                <p className="text-sm text-gray-400">Caso #: {editableCase.caseNumber} | Creado: {editableCase.createdDate}</p>
                
                <div className="divider"></div>

                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Agent */}
                        <div className="form-control">
                            <label className="label"><span className="label-text font-bold">Operador Asignado</span></label>
                            <select className="select select-bordered w-full" value={editableCase.assignedAgent.id} onChange={handleAgentChange}>
                                {MOCK_AGENTS.map(agent => (
                                    <option key={agent.id} value={agent.id}>{agent.name}</option>
                                ))}
                            </select>
                        </div>
                        {/* Status */}
                        <div className="form-control">
                             <label className="label"><span className="label-text font-bold">Estado</span></label>
                            <select name="status" className="select select-bordered w-full" value={editableCase.status} onChange={handleChange}>
                                {CASE_STATUSES.map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                        </div>
                        {/* Priority */}
                        <div className="form-control">
                            <label className="label"><span className="label-text font-bold">Prioridad</span></label>
                            <select name="priority" className="select select-bordered w-full" value={editableCase.priority} onChange={handleChange}>
                                {PRIORITIES.map(priority => (
                                    <option key={priority} value={priority}>{priority}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Appointment Management Section - Conditional */}
                    {editableCase.status === 'Citado' && (
                        <div className="p-4 bg-base-100 rounded-lg border border-primary/50">
                            <h4 className="font-bold text-lg mb-3 flex items-center gap-2"><CalendarIcon /> Gestión de Cita</h4>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label"><span className="label-text">Fecha y Hora de la Cita</span></label>
                                    <input 
                                        type="datetime-local"
                                        name="appointmentDate"
                                        className="input input-bordered w-full"
                                        value={editableCase.appointmentDate || ''}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-control justify-end">
                                    <label className="label cursor-pointer gap-2">
                                        <span className="label-text">Enviar Uber al cliente</span> 
                                        <input 
                                            type="checkbox"
                                            name="uberRequested"
                                            className="toggle toggle-primary"
                                            checked={editableCase.uberRequested || false}
                                            onChange={handleChange}
                                        />
                                    </label>
                                </div>
                                <div className="form-control md:col-span-2">
                                    <label className="label"><span className="label-text">Notas de la Cita</span></label>
                                    <textarea 
                                        name="appointmentNotes"
                                        className="textarea textarea-bordered h-20" 
                                        placeholder="Ej: Cliente necesita ayuda para movilidad, confirmar dirección..."
                                        value={editableCase.appointmentNotes || ''}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                    )}


                     <div>
                        <h4 className="font-bold text-lg mb-2">Resumen Inicial del Caso</h4>
                        <p className="text-sm bg-base-100 p-2 rounded">{caseData.summary}</p>
                    </div>

                    {/* Notes */}
                    <div className="form-control">
                        <label className="label"><span className="label-text font-bold">Historial de Gestiones y Próximos Pasos</span></label>
                        <textarea 
                            name="notes"
                            className="textarea textarea-bordered h-32" 
                            placeholder="Añade aquí las actualizaciones y gestiones del caso..."
                            value={editableCase.notes}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    {/* AI Summary */}
                    <div className="mt-4">
                        <button className={`btn btn-secondary w-full ${isSummarizing ? 'loading' : ''}`} onClick={handleSummarize} disabled={isSummarizing}>
                            {isSummarizing ? 'Resumiendo...' : 'Generar Resumen de Gestiones con IA'}
                        </button>
                        {aiSummary && (
                            <div className="mt-4">
                                <h4 className="font-bold text-lg mb-2">Resumen Generado con IA</h4>
                                <blockquote className="text-sm bg-primary/20 p-3 rounded border-l-4 border-primary italic">{aiSummary}</blockquote>
                            </div>
                        )}
                    </div>
                </div>

                <div className="modal-action">
                    <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
                    <button className="btn btn-primary" onClick={handleUpdate}>Actualizar Caso</button>
                </div>
            </div>
        </div>
    );
};