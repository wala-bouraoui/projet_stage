import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from '../services/auth.service';


// Vérifie que l'utilisateur est connecté
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};


// Guard réservé aux administrateurs
export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (
    authService.isAuthenticated() &&
    authService.hasRole('ADMINISTRATEUR')
  ) {
    return true;
  }

  return router.createUrlTree(['/dashboard']);
};


// Vérifie si le premier administrateur existe
export const loginGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.verifierStatutInitialisation().pipe(
    map(statut => {

      // Aucun administrateur en base
      if (statut.setupRequis) {
        console.log('Aucun administrateur : redirection vers /setup');
        return router.createUrlTree(['/setup']);
      }

      // Un administrateur existe : afficher le login
      console.log('Administrateur existant : affichage du login');
      return true;
    }),

    catchError(error => {
      console.error(
        'Erreur lors de la vérification du statut initialisation :',
        error
      );

      // Si le backend est indisponible, on laisse le login s'afficher
      return of(true);
    })
  );
};


// Empêche l'accès à /setup lorsqu'un administrateur existe déjà
export const setupGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.verifierStatutInitialisation().pipe(
    map(statut => {

      // Un administrateur existe déjà
      if (!statut.setupRequis) {
        return router.createUrlTree(['/login']);
      }

      // Aucun administrateur : autoriser /setup
      return true;
    }),

    catchError(error => {
      console.error(
        'Erreur lors de la vérification du setup :',
        error
      );

      // En cas d'erreur, on laisse /setup accessible
      return of(true);
    })
  );
};
