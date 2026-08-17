import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Utilisateur } from '../../core/models/models';
import { UtilisateurService } from '../../core/services/utilisateur.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-utilisateur-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './utilisateur-list.component.html',
  styleUrl: './utilisateur-list.component.css'
})
export class UtilisateurListComponent implements OnInit {

  utilisateurs: Utilisateur[] = [];
  chargement = false;
  erreur: string | null = null;

  constructor(
    private utilisateurService: UtilisateurService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.charger();
  }

  charger(): void {
    this.chargement = true;
    this.utilisateurService.lister().subscribe({
      next: data => { this.utilisateurs = data; this.chargement = false; },
      error: () => { this.chargement = false; }
    });
  }

  // Un admin ne peut pas s'auto-desactiver / s'auto-supprimer (evite de se
  // verrouiller hors de l'application) - deja verifie cote backend, on le
  // reflete aussi cote UI pour desactiver les boutons correspondants.
  estMoi(utilisateur: Utilisateur): boolean {
    return this.authService.getUser()?.email === utilisateur.email;
  }

  basculerActivation(utilisateur: Utilisateur): void {
    if (!utilisateur.id) return;
    this.erreur = null;
    const nouvelEtat = !utilisateur.actif;

    this.utilisateurService.changerActivation(utilisateur.id, nouvelEtat).subscribe({
      next: maj => {
        utilisateur.actif = maj.actif;
      },
      error: err => {
        this.erreur = err?.error?.message ?? "Action impossible.";
      }
    });
  }

  supprimer(utilisateur: Utilisateur): void {
    if (!utilisateur.id) return;
    if (!confirm(`Supprimer le compte de ${utilisateur.prenom} ${utilisateur.nom} ?`)) return;

    this.erreur = null;
    this.utilisateurService.supprimer(utilisateur.id).subscribe({
      next: () => {
        this.utilisateurs = this.utilisateurs.filter(u => u.id !== utilisateur.id);
      },
      error: err => {
        this.erreur = err?.error?.message ?? "Suppression impossible.";
      }
    });
  }

  libelleRole(utilisateur: Utilisateur): string {
    return utilisateur.role === 'ADMINISTRATEUR' ? 'Administrateur' : 'Conseiller bancaire';
  }
}
