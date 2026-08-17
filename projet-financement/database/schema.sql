-- ============================================================
-- Schema de la base de donnees - Assistant IA d'analyse
-- des demandes de financement (version MySQL)
-- (Genere automatiquement par Hibernate en dev via ddl-auto=update,
--  ce script est fourni a titre de reference / pour un environnement
--  ou la creation manuelle est preferee)
-- ============================================================

CREATE DATABASE IF NOT EXISTS finance_assistant
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE finance_assistant;

CREATE TABLE IF NOT EXISTS utilisateurs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    mot_de_passe VARCHAR(255) NOT NULL,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    role VARCHAR(30) NOT NULL,
    actif BOOLEAN NOT NULL DEFAULT TRUE,
    CONSTRAINT chk_role CHECK (role IN ('ADMINISTRATEUR', 'CONSEILLER_BANCAIRE'))
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS clients (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    cin VARCHAR(20) UNIQUE,
    date_naissance DATE,
    email VARCHAR(255) NOT NULL UNIQUE,
    telephone VARCHAR(30),
    adresse VARCHAR(255),
    profession VARCHAR(150),
    date_creation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS demandes_financement (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    client_id BIGINT NOT NULL,
    type_financement VARCHAR(40) NOT NULL,
    montant_demande DECIMAL(14,2) NOT NULL,
    duree_souhaitee_mois INT NOT NULL,
    revenu_mensuel DECIMAL(14,2) NOT NULL,
    charges_mensuelles DECIMAL(14,2) NOT NULL,
    situation_professionnelle VARCHAR(30) NOT NULL,
    objet_financement VARCHAR(1000),
    statut VARCHAR(20) NOT NULL DEFAULT 'EN_ATTENTE',
    date_creation DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    conseiller_id BIGINT,
    CONSTRAINT fk_demande_client FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    CONSTRAINT fk_demande_conseiller FOREIGN KEY (conseiller_id) REFERENCES utilisateurs(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS analyses_ia (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    demande_id BIGINT NOT NULL,
    conseiller_id BIGINT NOT NULL,
    date_analyse DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    resume VARCHAR(2000),
    points_forts VARCHAR(1000),
    points_vigilance VARCHAR(1000),
    niveau_risque VARCHAR(10),
    justification_risque VARCHAR(1000),
    recommandations VARCHAR(1500),
    CONSTRAINT chk_niveau_risque CHECK (niveau_risque IN ('FAIBLE', 'MOYEN', 'ELEVE')),
    CONSTRAINT fk_analyse_demande FOREIGN KEY (demande_id) REFERENCES demandes_financement(id) ON DELETE CASCADE,
    CONSTRAINT fk_analyse_conseiller FOREIGN KEY (conseiller_id) REFERENCES utilisateurs(id)
) ENGINE=InnoDB;

-- Index utiles pour la recherche multicritere et l'historique
CREATE INDEX idx_clients_nom_prenom ON clients (nom, prenom);
CREATE INDEX idx_demandes_client ON demandes_financement (client_id);
CREATE INDEX idx_analyses_demande ON analyses_ia (demande_id);

-- Premier compte administrateur : cree automatiquement au premier demarrage
-- via l'ecran d'initialisation du frontend, qui appelle
-- POST /api/auth/setup-admin (disponible uniquement tant qu'aucun
-- ADMINISTRATEUR n'existe en base - voir AuthService.setupAdmin).
-- Les comptes conseiller (et les admins suivants) sont ensuite crees
-- exclusivement par un administrateur via POST /api/admin/utilisateurs.
-- Le mot de passe est hache automatiquement en BCrypt par l'application.
