import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { RouterLink } from '@angular/router';
import { LeadsService } from '../../services/leads.service';
import { PropertiesService } from '../../services/properties.service';
import { LeadStatus } from '../../models/lead.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ChartModule, CardModule, ButtonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  totalLeads = 0;
  totalProperties = 0;
  leadsByStatusData: any;
  leadsByStatusOptions: any;
  propertiesByCityData: any;
  propertiesByCityOptions: any;

  constructor(
    private leadsService: LeadsService,
    private propertiesService: PropertiesService
  ) { }

  ngOnInit() {
    this.initCharts();
    this.loadData();
  }

  loadData() {
    this.leadsService.findAll().subscribe(leads => {
      this.totalLeads = leads.length;
      this.updateStatusChart(leads);
    });

    this.propertiesService.findAll().subscribe(properties => {
      this.totalProperties = properties.length;
      this.updateCityChart(properties);
    });
  }

  updateStatusChart(leads: any[]) {
    const statusCounts: Record<string, number> = {};
    Object.values(LeadStatus).forEach(status => statusCounts[status] = 0);

    leads.forEach(lead => {
      const status = lead.status;
      if (statusCounts[status] !== undefined) {
        statusCounts[status]++;
      }
    });

    this.leadsByStatusData = {
      labels: Object.keys(statusCounts),
      datasets: [
        {
          data: Object.values(statusCounts),
          backgroundColor: [
            '#3b82f6', // New - Blue
            '#eab308', // Contacted - Yellow
            '#a855f7', // Negotiation - Purple
            '#22c55e', // Converted - Green
            '#ef4444'  // Lost - Red
          ]
        }
      ]
    };
  }

  updateCityChart(properties: any[]) {
    const cityCounts: Record<string, number> = {};
    properties.forEach(p => {
      if (p.city) {
        cityCounts[p.city] = (cityCounts[p.city] || 0) + 1;
      } else {
        cityCounts['Não informado'] = (cityCounts['Não informado'] || 0) + 1;
      }
    });

    this.propertiesByCityData = {
      labels: Object.keys(cityCounts),
      datasets: [
        {
          label: 'Propriedades por Município',
          data: Object.values(cityCounts),
          backgroundColor: '#f97316' // Orange
        }
      ]
    };
  }

  initCharts() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color');

    this.leadsByStatusOptions = {
      plugins: {
        legend: {
          labels: {
            usePointStyle: true,
            color: textColor
          }
        }
      }
    };

    this.propertiesByCityOptions = {
      plugins: {
        legend: {
          labels: {
            color: textColor
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            color: textColor
          },
          grid: {
            color: documentStyle.getPropertyValue('--surface-border'),
            drawBorder: false
          }
        },
        x: {
          ticks: {
            color: textColor
          },
          grid: {
            color: documentStyle.getPropertyValue('--surface-border'),
            drawBorder: false
          }
        }
      }
    };
  }
}
