import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

// Layout commun a toutes les pages protegees (tableau de bord, clients,
// gestion des utilisateurs...). Le lien "Utilisateurs" n'apparait que
// pour le role ADMINISTRATEUR.
@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {
  constructor(public authService: AuthService) {}

  get utilisateur() {
    return this.authService.getUser();
  }

  get estAdmin(): boolean {
    return this.authService.hasRole('ADMINISTRATEUR');
  }

  deconnexion(): void {
    this.authService.logout();
    window.location.href = '/login';
  }
}
