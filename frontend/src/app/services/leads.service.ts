import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lead } from '../models/lead.model';

@Injectable({
    providedIn: 'root'
})
export class LeadsService {
    private apiUrl = 'http://localhost:3000/leads';

    constructor(private http: HttpClient) { }

    findAll(): Observable<Lead[]> {
        return this.http.get<Lead[]>(this.apiUrl);
    }

    findOne(id: string): Observable<Lead> {
        return this.http.get<Lead>(`${this.apiUrl}/${id}`);
    }

    create(lead: any): Observable<Lead> {
        return this.http.post<Lead>(this.apiUrl, lead);
    }

    update(id: string, lead: any): Observable<Lead> {
        return this.http.patch<Lead>(`${this.apiUrl}/${id}`, lead);
    }

    delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
