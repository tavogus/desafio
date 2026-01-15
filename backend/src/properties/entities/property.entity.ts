import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Lead } from '../../leads/entities/lead.entity';

@Entity()
export class Property {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    culture: string; // Soja, Milho, Algodão

    @Column({ default: 'S/A' })
    city: string;

    @Column('float')
    area: number; // Hectares

    @Column({ nullable: true })
    geometry: string; // Placeholder for WKT or similar

    @ManyToOne(() => Lead, (lead) => lead.properties, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'leadId' })
    lead: Lead;

    @Column()
    leadId: string;
}
