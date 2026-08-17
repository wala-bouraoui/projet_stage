import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UtilisateurService } from '../../core/services/utilisateur.service';

// Formulaire de creation/modification d'un compte utilisateur.
// Le mot de passe n'est demande qu'a la creation (l'admin ne peut pas
// consulter/reinitialiser le mot de passe d'un conseiller depuis cet ecran
// dans cette premiere version).
@Component({
  selector: 'app-utilisateur-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './utilisateur-form.component.html',
  styleUrl: './utilisateur-form.component.css'
})
export class UtilisateurFormComponent implements OnInit {

  form: FormGroup;
  modeEdition = false;
  utilisateurId: number | null = null;
  chargement = false;
  erreur: string | null = null;

  constructor(
    private fb: FormBuilder,
    private utilisateurService: UtilisateurService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      motDePasse: [''],
      role: ['CONSEILLER_BANCAIRE', Validators.required]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.modeEdition = true;
      this.utilisateurId = Number(idParam);
      // L'email et le mot de passe ne sont pas modifiables depuis cet ecran
      this.form.get('email')?.disable();
      this.form.removeControl('motDePasse');
      this.charger(this.utilisateurId);
    } else {
      this.form.get('motDePasse')?.setValidators([Validators.required, Validators.minLength(6)]);
      this.form.get('motDePasse')?.updateValueAndValidity();
    }
  }

  charger(id: number): void {
    this.chargement = true;
    this.utilisateurService.obtenir(id).subscribe({
      next: u => {
        this.form.patchValue(u);
        this.chargement = false;
      },
      error: () => { this.chargement = false; }
    });
  }

  soumettre(): void {
    if (this.form.invalid) return;
    this.chargement = true;
    this.erreur = null;

    const requete$ = this.modeEdition && this.utilisateurId
      ? this.utilisateurService.modifier(this.utilisateurId, this.form.getRawValue())
      : this.utilisateurService.creer(this.form.getRawValue());

    requete$.subscribe({
      next: () => {
        this.chargement = false;
        this.router.navigate(['/admin/utilisateurs']);
      },
      error: err => {
        this.chargement = false;
        this.erreur = err?.error?.message ?? "Une erreur est survenue.";
      }
    });
  }
}
