import { LeadStatus } from '../entities/lead.entity';
export declare class CreateLeadDto {
    name: string;
    cpf: string;
    email: string;
    phone: string;
    status?: LeadStatus;
    comments?: string;
}
