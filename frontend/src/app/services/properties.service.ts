import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Property } from '../models/property.model';

@Injectable({
    providedIn: 'root'
})
export class PropertiesService {
    private apiUrl = 'http://localhost:3000/properties';

    constructor(private http: HttpClient) { }

    findAll(): Observable<Property[]> {
        return this.http.get<Property[]>(this.apiUrl);
    }

    create(property: any): Observable<Property> {
        return this.http.post<Property>(this.apiUrl, property);
    }

    update(id: string, property: any): Observable<Property> {
        return this.http.patch<Property>(`${this.apiUrl}/${id}`, property);
    }

    delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
