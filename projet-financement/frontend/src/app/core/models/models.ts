export type Role = 'ADMINISTRATEUR' | 'CONSEILLER_BANCAIRE';

export interface AuthResponse {
  token: string;
  email: string;
  nom: string;
  prenom: string;
  role: Role;
}

export interface LoginRequest {
  email: string;
  motDePasse: string;
}

export interface Utilisateur {
  id?: number;
  nom: string;
  prenom: string;
  email: string;
  role: Role;
  actif: boolean;
}

export interface CreateUtilisateurRequest {
  nom: string;
  prenom: string;
  email: string;
  motDePasse: string;
  role: Role;
}

export interface UpdateUtilisateurRequest {
  nom: string;
  prenom: string;
  role: Role;
}

export interface SetupAdminRequest {
  nom: string;
  prenom: string;
  email: string;
  motDePasse: string;
}

export interface SetupStatusResponse {
  setupRequis: boolean;
}

export interface Client {
  id?: number;
  nom: string;
  prenom: string;
  cin?: string;
  dateNaissance?: string;
  email: string;
  telephone?: string;
  adresse?: string;
  profession?: string;
}
