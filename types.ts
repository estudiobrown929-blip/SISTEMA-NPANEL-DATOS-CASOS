export type CaseStatus = 'Abierto' | 'En Progreso' | 'Citado' | 'Cliente Confirmado' | 'Cerrado' | 'Pendiente';
export type Priority = 'Alta' | 'Media' | 'Baja';

export interface SalesAgent {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface AppNotification {
  id: string;
  recipientId: string; // ID of the SalesAgent
  message: string;
  read: boolean;
  date: string;
  caseId?: string; // Optional: to link directly to a case
}


export interface Case {
  id: string;
  caseNumber: string;
  title: string;
  clientName: string;
  status: CaseStatus;
  priority: Priority;
  assignedAgent: SalesAgent;
  createdDate: string;
  summary: string;
  notes: string;
  source: 'WhatsApp' | 'Referencia';
  phone?: string;
  referredBy?: string;
  
  // Nuevos campos para la gestión de citas
  appointmentDate?: string;
  uberRequested?: boolean;
  appointmentNotes?: string;
}

export interface SummaryStats {
    totalCases: number;
    openCases: number;
    closedCases: number;
    highPriority: number;
}
