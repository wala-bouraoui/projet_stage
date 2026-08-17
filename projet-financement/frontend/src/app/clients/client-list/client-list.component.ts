import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject, of } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  catchError,
  finalize
} from 'rxjs/operators';

import { Client } from '../../core/models/models';
import { ClientService } from '../../core/services/client.service';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.css'
})
export class ClientListComponent implements OnInit, OnDestroy {

  clients: Client[] = [];
  motCle = '';
  chargement = false;

  private rechercheSubject = new Subject<string>();

  constructor(private clientService: ClientService) {}

  ngOnInit(): void {

    // Charger tous les clients au démarrage
    this.charger();

    // Recherche automatique lors de la saisie
    this.rechercheSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(motCle => {
        this.chargement = true;

        return this.clientService.lister(motCle).pipe(
          catchError(() => of([])),
          finalize(() => {
            this.chargement = false;
          })
        );
      })
    ).subscribe(clients => {
      this.clients = clients;
    });
  }

  rechercher(): void {
    this.rechercheSubject.next(this.motCle.trim());
  }

  charger(): void {
    this.chargement = true;

    this.clientService.lister().subscribe({
      next: data => {
        this.clients = data;
        this.chargement = false;
      },
      error: () => {
        this.clients = [];
        this.chargement = false;
      }
    });
  }

  supprimer(client: Client): void {
    if (!client.id) return;

    if (!confirm(`Supprimer le client ${client.prenom} ${client.nom} ?`)) {
      return;
    }

    this.clientService.supprimer(client.id).subscribe(() => {
      this.clients = this.clients.filter(c => c.id !== client.id);
    });
  }

  ngOnDestroy(): void {
    this.rechercheSubject.complete();
  }
}