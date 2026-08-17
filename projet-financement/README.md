# Assistant IA d'analyse des demandes de financement

Projet de stage – squelette technique livré pour la semaine 1
(analyse, conception, mise en place technique, authentification, module clients).

## Structure du dépôt

```
projet-financement/
├── backend/          → Spring Boot (API REST, Spring Security + JWT, JPA)
├── frontend/          → Angular (standalone components)
└── database/
    └── schema.sql     → Script SQL de référence (PostgreSQL)
```

## Ce qui est livré cette semaine

- **Conception** : entités identifiées (Utilisateur, Client, DemandeFinancement, AnalyseIA)
  déjà modélisées en JPA + script SQL correspondant.
- **Authentification** : Spring Security + JWT, gestion des rôles
  `ADMINISTRATEUR` / `CONSEILLER_BANCAIRE`, endpoints `/api/auth/login` et `/api/auth/register`.
- **Module Clients** : CRUD complet (API + interfaces Angular) + recherche multicritère
  (nom, prénom, email, CIN).
- **Préparation étape suivante** : entités `DemandeFinancement` et `AnalyseIA` déjà créées
  en base pour enchaîner directement sur le module de gestion des demandes.

## Démarrage — Backend

Prérequis : Java 17, Maven, MySQL.

```bash
# 1. Créer la base de données (ou laissez faire automatiquement,
# voir remarque ci-dessous)
mysql -u root -p -e "CREATE DATABASE finance_assistant CHARACTER SET utf8mb4;"

# 2. Adapter si besoin les identifiants dans :
# backend/src/main/resources/application.properties
# (spring.datasource.username / spring.datasource.password)

# 3. Lancer l'application
cd backend
mvn spring-boot:run
```

> L'URL de connexion contient `createDatabaseIfNotExist=true` : si la base
> `finance_assistant` n'existe pas encore, MySQL la crée automatiquement au
> premier démarrage (l'utilisateur MySQL utilisé doit avoir les droits suffisants).

L'API démarre sur `http://localhost:8080`.
Le schéma de tables est créé automatiquement par Hibernate (`ddl-auto=update`).
Le fichier `database/schema.sql` est fourni à titre de référence si vous préférez créer les
tables manuellement.

### Tester avec Postman

1. `POST http://localhost:8080/api/auth/register`
   ```json
   {
     "nom": "Ben Ali",
     "prenom": "Sami",
     "email": "sami.benali@banque.tn",
     "motDePasse": "MotDePasse123!",
     "role": "ADMINISTRATEUR"
   }
   ```
2. `POST http://localhost:8080/api/auth/login` → récupérer le `token`.
3. Ajouter l'en-tête `Authorization: Bearer <token>` sur les appels suivants.
4. `GET/POST/PUT/DELETE http://localhost:8080/api/clients` → CRUD clients.
5. `GET http://localhost:8080/api/clients?recherche=ben` → recherche multicritère.

> Remarque : l'endpoint `/register` est ouvert pour faciliter les tests de la semaine 1.
> Il faudra le restreindre aux administrateurs authentifiés dès que la gestion des comptes
> sera finalisée (actuellement seul `/api/auth/**` est public dans `SecurityConfig`).

## Démarrage — Frontend

Prérequis : Node.js 18+, Angular CLI.

```bash
cd frontend
npm install
ng serve
```

L'application démarre sur `http://localhost:4200` et pointe vers l'API sur
`http://localhost:8080/api` (voir `src/environments/environment.ts`).

Pages disponibles :
- `/login` — connexion
- `/dashboard` — tableau de bord (indicateurs à brancher à l'étape suivante)
- `/clients` — liste + recherche
- `/clients/nouveau` — création
- `/clients/:id/modifier` — modification

## Git

```bash
cd projet-financement
git init
git add .
git commit -m "Semaine 1 : conception, authentification JWT, module clients"
```

## Prochaine étape (semaine 2)

- Développer les API CRUD pour `DemandeFinancement` (entité déjà prête).
- Développer les interfaces Angular du module demandes de financement.
- Démarrer l'intégration du modèle d'IA (OpenAI API ou Hugging Face) pour l'analyse
  automatique des dossiers (résumé, points forts/vigilance, niveau de risque, recommandations).
