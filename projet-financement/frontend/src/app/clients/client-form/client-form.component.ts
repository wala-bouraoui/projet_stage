import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientService } from '../../core/services/client.service';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.css'
})
export class ClientFormComponent implements OnInit {

  form: FormGroup;
  modeEdition = false;
  clientId: number | null = null;
  erreur: string | null = null;

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      cin: [''],
      dateNaissance: [''],
      email: ['', [Validators.required, Validators.email]],
      telephone: [''],
      adresse: [''],
      profession: ['']
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.modeEdition = true;
      this.clientId = Number(idParam);
      this.clientService.obtenir(this.clientId).subscribe(client => this.form.patchValue(client));
    }
  }

  annuler(): void {
    this.router.navigate(['/clients']);
  }

  soumettre(): void {
    if (this.form.invalid) return;
    this.erreur = null;

    const operation = this.modeEdition && this.clientId
      ? this.clientService.modifier(this.clientId, this.form.value)
      : this.clientService.creer(this.form.value);

    operation.subscribe({
      next: () => this.router.navigate(['/clients']),
      error: err => this.erreur = err.error?.message ?? 'Une erreur est survenue.'
    });
  }
}
