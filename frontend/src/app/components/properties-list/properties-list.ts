import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PropertiesService } from '../../services/properties.service';
import { Property } from '../../models/property.model';

@Component({
  selector: 'app-properties-list',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    InputNumberModule,
    ReactiveFormsModule
  ],
  templateUrl: './properties-list.html',
  styleUrl: './properties-list.css'
})
export class PropertiesListComponent implements OnInit, OnChanges {
  @Input() leadId!: string;
  properties: Property[] = [];
  displayDialog: boolean = false;
  propertyForm: FormGroup;
  isEditMode: boolean = false;
  currentPropertyId: string | null = null;

  constructor(
    private propertiesService: PropertiesService,
    private fb: FormBuilder
  ) {
    this.propertyForm = this.fb.group({
      name: ['', Validators.required],
      culture: ['', Validators.required],
      city: ['', Validators.required],
      area: [null, Validators.required],
      geometry: ['']
    });
  }

  ngOnInit(): void {
    if (this.leadId) {
      this.loadProperties();
    }
  }

  ngOnChanges(): void {
    if (this.leadId) {
      this.loadProperties();
    }
  }

  loadProperties() {
    this.propertiesService.findAll().subscribe(data => {
      this.properties = data.filter(p => p.leadId === this.leadId);
    });
  }

  showDialog() {
    this.isEditMode = false;
    this.propertyForm.reset();
    this.displayDialog = true;
  }

  editProperty(property: Property) {
    this.isEditMode = true;
    this.currentPropertyId = property.id;
    this.propertyForm.patchValue(property);
    this.displayDialog = true;
  }

  deleteProperty(id: string) {
    if (confirm('Tem certeza que deseja excluir esta propriedade?')) {
      this.propertiesService.delete(id).subscribe(() => {
        this.loadProperties();
      });
    }
  }

  saveProperty() {
    if (this.propertyForm.valid) {
      const propertyData = { ...this.propertyForm.value, leadId: this.leadId };

      if (this.isEditMode && this.currentPropertyId) {
        this.propertiesService.update(this.currentPropertyId, propertyData).subscribe(() => {
          this.displayDialog = false;
          this.loadProperties();
        });
      } else {
        this.propertiesService.create(propertyData).subscribe(() => {
          this.displayDialog = false;
          this.loadProperties();
        });
      }
    }
  }
}
