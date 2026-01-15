import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { TextareaModule } from 'primeng/textarea';
import { DividerModule } from 'primeng/divider';
import { LeadsService } from '../../services/leads.service';
import { LeadStatus } from '../../models/lead.model';
import { PropertiesListComponent } from '../properties-list/properties-list';

@Component({
  selector: 'app-lead-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    SelectModule,
    ButtonModule,
    TextareaModule,
    PropertiesListComponent,
    DividerModule
  ],
  templateUrl: './lead-form.html',
  styleUrl: './lead-form.css'
})
export class LeadFormComponent implements OnInit {
  leadForm: FormGroup;
  isEditMode = false;
  leadId: string | null = null;
  statuses = Object.values(LeadStatus).map(status => ({ label: status, value: status }));

  constructor(
    private fb: FormBuilder,
    private leadsService: LeadsService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.leadForm = this.fb.group({
      name: ['', Validators.required],
      cpf: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      status: [LeadStatus.NEW, Validators.required],
      comments: ['']
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.leadId = params.get('id');
      if (this.leadId) {
        this.isEditMode = true;
        this.loadLead(this.leadId);
      }
    });
  }

  loadLead(id: string) {
    this.leadsService.findOne(id).subscribe(lead => {
      this.leadForm.patchValue(lead);
    });
  }

  onSubmit() {
    if (this.leadForm.valid) {
      if (this.isEditMode && this.leadId) {
        this.leadsService.update(this.leadId, this.leadForm.value).subscribe(() => {
          this.router.navigate(['/leads']);
        });
      } else {
        this.leadsService.create(this.leadForm.value).subscribe(() => {
          this.router.navigate(['/leads']);
        });
      }
    }
  }

  onCancel() {
    this.router.navigate(['/leads']);
  }
}
