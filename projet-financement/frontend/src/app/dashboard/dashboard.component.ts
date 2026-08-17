import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../core/services/auth.service';

// NOTE : les indicateurs (nb clients, nb demandes, repartition des risques...)
// seront branches sur de vraies API lors du developpement du module
// "Gestion des demandes de financement" et "Tableau de bord".
// La sidebar/navigation vit desormais dans MainLayoutComponent.
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  constructor(private authService: AuthService) {}

  get utilisateur() {
    return this.authService.getUser();
  }
}
