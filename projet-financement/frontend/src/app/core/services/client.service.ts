import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Client } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ClientService {

  private readonly baseUrl = `${environment.apiUrl}/clients`;

  constructor(private http: HttpClient) {}

  lister(recherche?: string): Observable<Client[]> {
    const url = recherche ? `${this.baseUrl}?recherche=${encodeURIComponent(recherche)}` : this.baseUrl;
    return this.http.get<Client[]>(url);
  }

  obtenir(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.baseUrl}/${id}`);
  }

  creer(client: Client): Observable<Client> {
    return this.http.post<Client>(this.baseUrl, client);
  }

  modifier(id: number, client: Client): Observable<Client> {
    return this.http.put<Client>(`${this.baseUrl}/${id}`, client);
  }

  supprimer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
