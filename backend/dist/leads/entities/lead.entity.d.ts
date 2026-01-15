import { Property } from '../../properties/entities/property.entity';
export declare enum LeadStatus {
    NEW = "Novo",
    CONTACTED = "Contato Inicial",
    NEGOTIATION = "Em Negocia\u00E7\u00E3o",
    CONVERTED = "Convertido",
    LOST = "Perdido"
}
export declare class Lead {
    id: string;
    name: string;
    cpf: string;
    email: string;
    phone: string;
    status: LeadStatus;
    comments: string;
    createdAt: Date;
    updatedAt: Date;
    properties: Property[];
}
