
import React from 'react';
import { Case } from '../types';
import { STATUS_COLORS, PRIORITY_COLORS } from '../constants';
import { WhatsAppIcon, UsersIcon } from './Icons';

interface CaseCardProps {
    caseData: Case;
    onViewDetails: (caseData: Case) => void;
}

export const CaseCard: React.FC<CaseCardProps> = ({ caseData, onViewDetails }) => {
    return (
        <div className="bg-base-200 p-4 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white">{caseData.title}</h3>
                    <div className={`badge ${PRIORITY_COLORS[caseData.priority]} text-white`}>{caseData.priority}</div>
                </div>
                <div className="flex items-center gap-2 text-sm text-base-content mb-4">
                    {caseData.source === 'WhatsApp' ? <WhatsAppIcon className="h-4 w-4 text-green-500" /> : <UsersIcon className="h-4 w-4 text-blue-400" />}
                    <span>{caseData.clientName}</span>
                </div>
                <p className="text-sm text-gray-400 mb-4 h-12 overflow-hidden">{caseData.summary}</p>
            </div>
            <div className="mt-auto">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center">
                        <img src={caseData.assignedAgent.avatarUrl} alt={caseData.assignedAgent.name} className="w-8 h-8 rounded-full mr-2" />
                        <span className="text-sm text-gray-300">{caseData.assignedAgent.name}</span>
                    </div>
                     <div className={`flex items-center gap-2 text-sm px-2 py-1 rounded-full ${STATUS_COLORS[caseData.status]} text-white`}>
                        <span className="w-2 h-2 rounded-full bg-white"></span>
                        {caseData.status}
                    </div>
                </div>
                <button
                    className="btn btn-primary btn-sm w-full"
                    onClick={() => onViewDetails(caseData)}
                >
                    Ver Detalles
                </button>
            </div>
        </div>
    );
};