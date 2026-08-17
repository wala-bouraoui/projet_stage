import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, Role, SetupAdminRequest, SetupStatusResponse } from '../models/models';

const TOKEN_KEY = 'fa_token';
const USER_KEY = 'fa_user';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private http: HttpClient) {}

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, request).pipe(
      tap(response => this.enregistrerSession(response))
    );
  }

  // Indique si la base est vide (aucun administrateur) : dans ce cas
  // l'ecran de connexion doit ceder la place a l'ecran d'initialisation.
  verifierStatutInitialisation(): Observable<SetupStatusResponse> {
    return this.http.get<SetupStatusResponse>(`${environment.apiUrl}/auth/setup-status`);
  }

  // Cree le tout premier compte administrateur puis ouvre directement la session.
  creerPremierAdmin(request: SetupAdminRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/setup-admin`, request).pipe(
      tap(response => this.enregistrerSession(response))
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  private enregistrerSession(response: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(USER_KEY, JSON.stringify(response));
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  getUser(): AuthResponse | null {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  hasRole(role: Role): boolean {
    return this.getUser()?.role === role;
  }
}
