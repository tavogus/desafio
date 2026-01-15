export enum LeadStatus {
    NEW = 'Novo',
    CONTACTED = 'Contato Inicial',
    NEGOTIATION = 'Em Negociação',
    CONVERTED = 'Convertido',
    LOST = 'Perdido',
}

export interface Lead {
    id: string;
    name: string;
    cpf: string;
    email: string;
    phone: string;
    status: LeadStatus;
    comments?: string;
    createdAt: string;
    updatedAt: string;
}
