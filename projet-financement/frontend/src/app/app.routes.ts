import { Routes } from '@angular/router';
import { authGuard, adminGuard, loginGuard, setupGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Ecran d'initialisation : uniquement accessible tant qu'aucun
  // administrateur n'existe en base (voir setupGuard).
  {
    path: 'setup',
    canActivate: [setupGuard],
    loadComponent: () => import('./auth/setup-admin/setup-admin.component').then(m => m.SetupAdminComponent)
  },

  // loginGuard redirige automatiquement vers /setup si la base est vide.
  {
    path: 'login',
    canActivate: [loginGuard],
    loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)
  },

  // Pages protegees, regroupees sous le layout partage (sidebar commune).
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'clients',
        loadComponent: () => import('./clients/client-list/client-list.component').then(m => m.ClientListComponent)
      },
      {
        path: 'clients/nouveau',
        loadComponent: () => import('./clients/client-form/client-form.component').then(m => m.ClientFormComponent)
      },
      {
        path: 'clients/:id/modifier',
        loadComponent: () => import('./clients/client-form/client-form.component').then(m => m.ClientFormComponent)
      },
      // Gestion des comptes utilisateurs : reservee a l'Administrateur.
      {
        path: 'admin/utilisateurs',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./admin/utilisateur-list/utilisateur-list.component').then(m => m.UtilisateurListComponent)
      },
      {
        path: 'admin/utilisateurs/nouveau',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./admin/utilisateur-form/utilisateur-form.component').then(m => m.UtilisateurFormComponent)
      },
      {
        path: 'admin/utilisateurs/:id/modifier',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./admin/utilisateur-form/utilisateur-form.component').then(m => m.UtilisateurFormComponent)
      }
    ]
  },

  { path: '**', redirectTo: 'login' }
];
