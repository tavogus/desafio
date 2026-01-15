import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { LeadsService } from './leads/leads.service';
import { PropertiesService } from './properties/properties.service';
import { LeadStatus } from './leads/entities/lead.entity';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const leadsService = app.get(LeadsService);
    const propertiesService = app.get(PropertiesService);

    console.log('Seeding data...');

    // Create Leads
    const lead1 = await leadsService.create({
        name: 'João Silva',
        cpf: '111.111.111-11',
        email: 'joao.silva@example.com',
        phone: '(31) 99999-9999',
        status: LeadStatus.NEW,
        comments: 'Interessado em fertilizantes para soja.',
    });

    const lead2 = await leadsService.create({
        name: 'Maria Oliveira',
        cpf: '222.222.222-22',
        email: 'maria.oliveira@example.com',
        phone: '(31) 88888-8888',
        status: LeadStatus.NEGOTIATION,
        comments: 'Negociando compra grande.',
    });

    console.log('Leads created:', lead1.id, lead2.id);

    // Create Properties
    await propertiesService.create({
        name: 'Fazenda Esperança',
        culture: 'Soja',
        area: 150,
        city: 'Uberaba',
        leadId: lead1.id,
        geometry: 'POINT(-44.0 -20.0)',
    });

    await propertiesService.create({
        name: 'Sítio do Sol',
        culture: 'Milho',
        area: 50,
        city: 'Patos de Minas',
        leadId: lead2.id,
        geometry: 'POINT(-43.0 -19.0)',
    });

    console.log('Properties created.');

    await app.close();
}
bootstrap();
