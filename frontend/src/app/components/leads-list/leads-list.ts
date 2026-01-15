import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { Lead, LeadStatus } from '../../models/lead.model';
import { LeadsService } from '../../services/leads.service';
import { PropertiesService } from '../../services/properties.service';

@Component({
  selector: 'app-leads-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule, TooltipModule, RouterLink],
  templateUrl: './leads-list.html',
  styleUrl: './leads-list.css'
})
export class LeadsListComponent implements OnInit {
  leads: Lead[] = [];
  private highValueLeadIds = new Set<string>();

  constructor(
    private leadsService: LeadsService,
    private propertiesService: PropertiesService
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.leadsService.findAll().subscribe((data) => {
      this.leads = data;
    });

    this.propertiesService.findAll().subscribe(props => {
      props.forEach(p => {
        if (p.area > 100) {
          this.highValueLeadIds.add(p.leadId);
        }
      });
    });
  }

  getSeverity(status: LeadStatus) {
    switch (status) {
      case LeadStatus.NEW:
        return 'info';
      case LeadStatus.CONTACTED:
        return 'warn';
      case LeadStatus.NEGOTIATION:
        return 'info';
      case LeadStatus.CONVERTED:
        return 'success';
      case LeadStatus.LOST:
        return 'danger';
      default:
        return 'secondary';
    }
  }

  isPriority(leadId: string): boolean {
    // In a real app, this should be a backend calculated field or filtered join
    // For this demo, we can assume we have the properties loaded or we fetch distinct high-value leads
    // Since I am not loading all properties here, I will cheat slightly and assume the backend could send this,
    // Or I will fetch all properties once to check.
    return this.highValueLeadIds.has(leadId);
  }
}
