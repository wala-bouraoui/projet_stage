import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CreateUtilisateurRequest, UpdateUtilisateurRequest, Utilisateur } from '../models/models';

// Reserve a l'Administrateur (routes /api/admin/utilisateurs cote backend).
@Injectable({ providedIn: 'root' })
export class UtilisateurService {

  private readonly baseUrl = `${environment.apiUrl}/admin/utilisateurs`;

  constructor(private http: HttpClient) {}

  lister(): Observable<Utilisateur[]> {
    return this.http.get<Utilisateur[]>(this.baseUrl);
  }

  obtenir(id: number): Observable<Utilisateur> {
    return this.http.get<Utilisateur>(`${this.baseUrl}/${id}`);
  }

  creer(request: CreateUtilisateurRequest): Observable<Utilisateur> {
    return this.http.post<Utilisateur>(this.baseUrl, request);
  }

  modifier(id: number, request: UpdateUtilisateurRequest): Observable<Utilisateur> {
    return this.http.put<Utilisateur>(`${this.baseUrl}/${id}`, request);
  }

  changerActivation(id: number, actif: boolean): Observable<Utilisateur> {
    return this.http.patch<Utilisateur>(`${this.baseUrl}/${id}/activation`, { actif });
  }

  supprimer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
