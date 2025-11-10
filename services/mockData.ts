import { Case, SalesAgent } from '../types';

// Function to get a future date for appointments
const getFutureDate = (days: number): string => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    date.setHours(10, 30, 0, 0); // Set a specific time for the appointment
    return date.toISOString().slice(0, 16);
};


export const MOCK_AGENTS: SalesAgent[] = [
    { id: 'agent1', name: 'Juan', avatarUrl: 'https://i.pravatar.cc/150?u=juan' },
    { id: 'agent2', name: 'Sergio', avatarUrl: 'https://i.pravatar.cc/150?u=sergio' },
    { id: 'agent3', name: 'Nicole', avatarUrl: 'https://i.pravatar.cc/150?u=nicole' },
    { id: 'agent4', name: 'Maxi', avatarUrl: 'https://i.pravatar.cc/150?u=maxi' },
    { id: 'agent5', name: 'Franco', avatarUrl: 'https://i.pravatar.cc/150?u=franco' },
    { id: 'agent6', name: 'Javier', avatarUrl: 'https://i.pravatar.cc/150?u=javier' },
];

export const MOCK_CASES: Case[] = [
    {
        id: 'case1',
        caseNumber: 'C-2024-001',
        title: 'Colisión en Av. Corrientes',
        clientName: 'Innovate Corp',
        status: 'En Progreso',
        priority: 'Alta',
        assignedAgent: MOCK_AGENTS[0],
        createdDate: '2024-07-15',
        summary: 'Cliente reporta colisión trasera con latigazo cervical. Requiere evaluación médica y legal.',
        notes: 'Reunión inicial con el cliente celebrada el 2024-07-16. La fase de investigación está en curso. Se solicitaron documentos clave a la parte contraria.',
        source: 'Referencia',
        phone: '+1-202-555-0171',
        referredBy: 'Taller "El Rápido"',
    },
    {
        id: 'case2',
        caseNumber: 'C-2024-002',
        title: 'Choque en Panamericana',
        clientName: 'Creative Minds LLC',
        status: 'Abierto',
        priority: 'Media',
        assignedAgent: MOCK_AGENTS[1],
        createdDate: '2024-07-20',
        summary: 'Hola, tuve un choque en la Panamericana, el otro conductor no tenía seguro. Necesito ayuda. Mi teléfono es +54-11-555-0182. Gracias, Laura.',
        notes: 'Hola, tuve un choque en la Panamericana, el otro conductor no tenía seguro. Necesito ayuda. Mi teléfono es +54-11-555-0182. Gracias, Laura.',
        source: 'WhatsApp',
        phone: '+54-11-555-0182',
    },
     {
        id: 'case6',
        caseNumber: 'C-2024-006',
        title: 'Atropello en cruce peatonal',
        clientName: 'Mariana Gomez',
        status: 'Citado',
        priority: 'Alta',
        assignedAgent: MOCK_AGENTS[5],
        createdDate: '2024-07-25',
        summary: 'Clienta atropellada en un cruce peatonal, sufrió fractura de tibia. El conductor se dio a la fuga.',
        notes: 'Contacto inicial realizado. Clienta muy angustiada, se le explicó el procedimiento. Aceptó venir al estudio para una consulta.',
        source: 'Referencia',
        phone: '+54-11-555-0210',
        referredBy: 'Hospital Central',
        appointmentDate: getFutureDate(2),
        uberRequested: true,
        appointmentNotes: 'La clienta tiene movilidad reducida, asegurar que el vehículo sea de fácil acceso.',
    },
    {
        id: 'case3',
        caseNumber: 'C-2024-003',
        title: 'Daños materiales por DNU',
        clientName: 'Juan Pérez',
        status: 'Cliente Confirmado',
        priority: 'Baja',
        assignedAgent: MOCK_AGENTS[2],
        createdDate: '2024-06-01',
        summary: 'Caso de daños materiales resuelto favorablemente para el cliente. Se obtuvo compensación completa.',
        notes: 'Caso resuelto fuera de los tribunales el 2024-07-10. Cliente recibió compensación y firmó contrato por otros servicios.',
        source: 'Referencia',
        phone: '+1-202-555-0199',
        referredBy: 'Estudio Contable Diaz',
    },
    {
        id: 'case4',
        caseNumber: 'C-2024-004',
        title: 'Choque múltiple en Gral. Paz',
        clientName: 'Sara Connor',
        status: 'Pendiente',
        priority: 'Alta',
        assignedAgent: MOCK_AGENTS[3],
        createdDate: '2024-07-22',
        summary: 'Clienta involucrada en un choque múltiple. Esperando peritaje para determinar responsabilidades.',
        notes: 'Actualmente recopilando informes policiales. A la espera de las declaraciones de los testigos.',
        source: 'WhatsApp',
        phone: '+1-202-555-0145',
    },
     {
        id: 'case5',
        caseNumber: 'C-2024-005',
        title: 'Negativa de cobertura de seguro',
        clientName: 'Miguel Rodríguez',
        status: 'En Progreso',
        priority: 'Media',
        assignedAgent: MOCK_AGENTS[4],
        createdDate: '2024-05-10',
        summary: 'La aseguradora del cliente se niega a cubrir los costos de reparación tras un siniestro.',
        notes: 'Se envió carta documento a la aseguradora. Plazo de respuesta vence la próxima semana. Preparando mediación.',
        source: 'Referencia',
        phone: '+1-202-555-0133',
        referredBy: 'Asesor de Seguros',
    }
];