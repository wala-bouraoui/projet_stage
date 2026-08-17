import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

// Ecran affiche uniquement lorsque la base est vide (aucun administrateur) :
// permet de creer le tout premier compte, indispensable pour ensuite
// pouvoir se connecter et creer les comptes conseillers.
@Component({
  selector: 'app-setup-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './setup-admin.component.html',
  styleUrl: './setup-admin.component.css'
})
export class SetupAdminComponent {

  form: FormGroup;
  erreur: string | null = null;
  chargement = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(6)]],
      confirmation: ['', Validators.required]
    });
  }

  soumettre(): void {
    if (this.form.invalid) return;

    const { motDePasse, confirmation } = this.form.value;
    if (motDePasse !== confirmation) {
      this.erreur = 'Les deux mots de passe ne correspondent pas.';
      return;
    }

    this.chargement = true;
    this.erreur = null;

    const { nom, prenom, email } = this.form.value;
    this.authService.creerPremierAdmin({ nom, prenom, email, motDePasse }).subscribe({
      next: () => {
        this.chargement = false;
        this.router.navigate(['/dashboard']);
      },
      error: err => {
        this.chargement = false;
        this.erreur = err?.error?.message ?? "Impossible de creer le compte administrateur.";
      }
    });
  }
}
