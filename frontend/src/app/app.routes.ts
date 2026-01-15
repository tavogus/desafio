import { Routes } from '@angular/router';
import { LeadsListComponent } from './components/leads-list/leads-list';
import { LeadFormComponent } from './components/lead-form/lead-form';
import { DashboardComponent } from './components/dashboard/dashboard';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'leads', component: LeadsListComponent },
    { path: 'leads/new', component: LeadFormComponent },
    { path: 'leads/:id', component: LeadFormComponent }
];
