import React, { useState } from 'react';
import { Case, Priority } from '../types';
import { MOCK_AGENTS } from '../services/mockData';
import { CASE_STATUSES, PRIORITIES } from '../constants';
import { summarizeCaseNotes, suggestCasePriority, extractLeadDataFromWhatsApp } from '../services/geminiService';
import { WhatsAppIcon, UsersIcon } from './Icons';

interface NewCaseModalProps {
    onClose: () => void;
    onSave: (newCase: Omit<Case, 'id' | 'createdDate'>) => void;
    showNotification: (message: string, type: 'success' | 'error') => void;
}

export const NewCaseModal: React.FC<NewCaseModalProps> = ({ onClose, onSave, showNotification }) => {
    const [step, setStep] = useState<'selection' | 'whatsapp' | 'referral'>('selection');

    // Common fields
    const [title, setTitle] = useState('');
    const [clientName, setClientName] = useState('');
    const [status, setStatus] = useState(CASE_STATUSES[0]);
    const [priority, setPriority] = useState<Priority>(PRIORITIES[1]);
    const [assignedAgentId, setAssignedAgentId] = useState(MOCK_AGENTS[0].id);
    const [notes, setNotes] = useState('');
    const [summary, setSummary] = useState('');
    const [phone, setPhone] = useState('');

    // WhatsApp specific
    const [rawWhatsApp, setRawWhatsApp] = useState('');

    // Referral specific
    const [referredBy, setReferredBy] = useState('');

    const [isGenerating, setIsGenerating] = useState(false);

    const resetForm = () => {
        setTitle('');
        setClientName('');
        setStatus(CASE_STATUSES[0]);
        setPriority(PRIORITIES[1]);
        setAssignedAgentId(MOCK_AGENTS[0].id);
        setNotes('');
        setSummary('');
        setPhone('');
        setRawWhatsApp('');
        setReferredBy('');
        setStep('selection');
    };

    const handleBackToSelection = () => {
        // Don't reset fields, just go back
        setStep('selection');
    };

    const handleExtractData = async () => {
        if (!rawWhatsApp) {
            showNotification('Pega el mensaje de WhatsApp para extraer datos.', 'error');
            return;
        }
        setIsGenerating(true);
        try {
            const data = await extractLeadDataFromWhatsApp(rawWhatsApp);
            setClientName(data.clientName || '');
            setPhone(data.phone || '');
            setSummary(data.summary || '');
            setNotes(rawWhatsApp); // Use the full message as notes
            setTitle(data.summary ? `Caso de ${data.clientName}` : '');
            
            // Also suggest priority based on the extracted summary
            if(data.summary) {
                const suggested = await suggestCasePriority(data.summary);
                setPriority(suggested);
            }
            showNotification('¡Datos extraídos con IA!', 'success');

        } catch (e) {
            showNotification(e instanceof Error ? e.message : 'Ocurrió un error desconocido.', 'error');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleGenerateSummaryAndPriority = async () => {
        if (!notes) {
            showNotification('Por favor, introduce algunas notas para generar un resumen.', 'error');
            return;
        }
        setIsGenerating(true);
        try {
            const generatedSummary = await summarizeCaseNotes(notes);
            setSummary(generatedSummary);
            
            const suggestedPriority = await suggestCasePriority(notes);
            setPriority(suggestedPriority);
            showNotification('¡Resumen y prioridad con IA generados!', 'success');
        } catch (e) {
            showNotification(e instanceof Error ? e.message : 'Ocurrió un error desconocido.', 'error');
        } finally {
            setIsGenerating(false);
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const assignedAgent = MOCK_AGENTS.find(a => a.id === assignedAgentId);
        if (!title || !clientName || !assignedAgent) {
            showNotification("Por favor, rellena los campos de Título, Cliente y Agente.", 'error');
            return;
        }
        onSave({
            caseNumber: `C-2024-${Math.floor(Math.random() * 900) + 100}`,
            title,
            clientName,
            status,
            priority,
            assignedAgent,
            summary: summary || 'No se proporcionó resumen.',
            notes,
            source: step === 'whatsapp' ? 'WhatsApp' : 'Referencia',
            phone,
            referredBy: step === 'referral' ? referredBy : undefined
        });
        resetForm(); // Reset after saving
    };

    const renderSelection = () => (
        <>
            <h3 className="font-bold text-xl mb-4 text-center">Añadir Nuevo Caso</h3>
            <p className="text-center mb-6">Selecciona la fuente del nuevo caso para empezar.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="btn btn-lg h-auto flex-col p-6 gap-3" onClick={() => setStep('whatsapp')}>
                    <WhatsAppIcon className="w-10 h-10 text-green-500" />
                    <span className="font-bold">Caso de WhatsApp</span>
                    <span className="text-xs font-normal normal-case">Pega un mensaje para extraer datos con IA.</span>
                </button>
                 <button className="btn btn-lg h-auto flex-col p-6 gap-3" onClick={() => setStep('referral')}>
                    <UsersIcon className="w-10 h-10 text-blue-400" />
                    <span className="font-bold">Caso por Referencia</span>
                    <span className="text-xs font-normal normal-case">Introduce los datos de un contacto referido.</span>
                 </button>
            </div>
             <div className="modal-action">
                <button type="button" className="btn" onClick={onClose}>Cancelar</button>
            </div>
        </>
    );

    const renderWhatsAppForm = () => (
         <form onSubmit={handleSubmit}>
            <h3 className="font-bold text-xl mb-4">Nuevo Caso de WhatsApp</h3>
            <div className="space-y-4">
                <textarea className="textarea textarea-bordered w-full col-span-1 md:col-span-2 h-24" placeholder="Pega aquí el mensaje completo de WhatsApp..." value={rawWhatsApp} onChange={e => setRawWhatsApp(e.target.value)}></textarea>
                <button type="button" className={`btn btn-secondary w-full ${isGenerating ? 'loading' : ''}`} onClick={handleExtractData} disabled={isGenerating}>
                    {isGenerating ? 'Procesando...' : 'Extraer Datos con IA'}
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Título del Caso" className="input input-bordered w-full" value={title} onChange={e => setTitle(e.target.value)} required />
                    <input type="text" placeholder="Nombre del Cliente" className="input input-bordered w-full" value={clientName} onChange={e => setClientName(e.target.value)} required />
                    <input type="tel" placeholder="Teléfono" className="input input-bordered w-full" value={phone} onChange={e => setPhone(e.target.value)} />
                    <select className="select select-bordered w-full" value={status} onChange={e => setStatus(e.target.value as any)}>
                        {CASE_STATUSES.map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select className="select select-bordered w-full" value={priority} onChange={e => setPriority(e.target.value as Priority)}>
                        {PRIORITIES.map(p => <option key={p}>{p}</option>)}
                    </select>
                    <select className="select select-bordered w-full" value={assignedAgentId} onChange={e => setAssignedAgentId(e.target.value)}>
                        {MOCK_AGENTS.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                    </select>
                    <textarea className="textarea textarea-bordered w-full col-span-1 md:col-span-2 h-20" placeholder="Resumen (generado por IA)..." value={summary} onChange={e => setSummary(e.target.value)}></textarea>
                </div>
            </div>
            <div className="modal-action">
                <button type="button" className="btn btn-ghost" onClick={handleBackToSelection}>Volver</button>
                <button type="submit" className="btn btn-primary">Guardar Caso</button>
            </div>
        </form>
    );

    const renderReferralForm = () => (
         <form onSubmit={handleSubmit}>
            <h3 className="font-bold text-xl mb-4">Nuevo Caso por Referencia</h3>
            <div className="space-y-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Nombre del Cliente" className="input input-bordered w-full" value={clientName} onChange={e => setClientName(e.target.value)} required />
                    <input type="tel" placeholder="Teléfono" className="input input-bordered w-full" value={phone} onChange={e => setPhone(e.target.value)} />
                    <input type="text" placeholder="Referido por" className="input input-bordered w-full md:col-span-2" value={referredBy} onChange={e => setReferredBy(e.target.value)} required />
                     <input type="text" placeholder="Título del Caso" className="input input-bordered w-full md:col-span-2" value={title} onChange={e => setTitle(e.target.value)} required />
                    <select className="select select-bordered w-full" value={status} onChange={e => setStatus(e.target.value as any)}>
                        {CASE_STATUSES.map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select className="select select-bordered w-full" value={priority} onChange={e => setPriority(e.target.value as Priority)}>
                        {PRIORITIES.map(p => <option key={p}>{p}</option>)}
                    </select>
                    <select className="select select-bordered w-full md:col-span-2" value={assignedAgentId} onChange={e => setAssignedAgentId(e.target.value)}>
                        {MOCK_AGENTS.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                    </select>
                    <textarea className="textarea textarea-bordered w-full col-span-1 md:col-span-2 h-24" placeholder="Notas / Motivo de la llamada..." value={notes} onChange={e => setNotes(e.target.value)}></textarea>
                     <div className="col-span-1 md:col-span-2">
                         <button type="button" className={`btn btn-secondary w-full ${isGenerating ? 'loading' : ''}`} onClick={handleGenerateSummaryAndPriority} disabled={isGenerating}>
                            {isGenerating ? 'Generando...' : 'Generar Resumen y Sugerir Prioridad con IA'}
                        </button>
                    </div>
                    <textarea className="textarea textarea-bordered w-full col-span-1 md:col-span-2 h-20" placeholder="Resumen (generado por IA)..." value={summary} onChange={e => setSummary(e.target.value)}></textarea>
                </div>
            </div>
            <div className="modal-action">
                <button type="button" className="btn btn-ghost" onClick={handleBackToSelection}>Volver</button>
                <button type="submit" className="btn btn-primary">Guardar Caso</button>
            </div>
        </form>
    );

    return (
        <div className="modal modal-open">
            <div className="modal-box w-11/12 max-w-2xl relative">
                <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 z-10">✕</button>
                {step === 'selection' && renderSelection()}
                {step === 'whatsapp' && renderWhatsAppForm()}
                {step === 'referral' && renderReferralForm()}
            </div>
        </div>
    );
};
