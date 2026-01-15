import { Lead } from '../../leads/entities/lead.entity';
export declare class Property {
    id: string;
    name: string;
    culture: string;
    city: string;
    area: number;
    geometry: string;
    lead: Lead;
    leadId: string;
}
