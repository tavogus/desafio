"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const leads_service_1 = require("./leads/leads.service");
const properties_service_1 = require("./properties/properties.service");
const lead_entity_1 = require("./leads/entities/lead.entity");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const leadsService = app.get(leads_service_1.LeadsService);
    const propertiesService = app.get(properties_service_1.PropertiesService);
    console.log('Seeding data...');
    const lead1 = await leadsService.create({
        name: 'João Silva',
        cpf: '111.111.111-11',
        email: 'joao.silva@example.com',
        phone: '(31) 99999-9999',
        status: lead_entity_1.LeadStatus.NEW,
        comments: 'Interessado em fertilizantes para soja.',
    });
    const lead2 = await leadsService.create({
        name: 'Maria Oliveira',
        cpf: '222.222.222-22',
        email: 'maria.oliveira@example.com',
        phone: '(31) 88888-8888',
        status: lead_entity_1.LeadStatus.NEGOTIATION,
        comments: 'Negociando compra grande.',
    });
    console.log('Leads created:', lead1.id, lead2.id);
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
//# sourceMappingURL=seed.js.map