package com.bank.finance.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * Entite preparee pour le module "Analyse par Intelligence Artificielle"
 * (developpement complet prevu a une etape ulterieure).
 */
@Entity
@Table(name = "analyses_ia")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnalyseIA {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "demande_id", nullable = false)
    private DemandeFinancement demande;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "conseiller_id", nullable = false)
    private Utilisateur conseiller;

    @Builder.Default
    private LocalDateTime dateAnalyse = LocalDateTime.now();

    @Column(length = 2000)
    private String resume;

    @Column(length = 1000)
    private String pointsForts;

    @Column(length = 1000)
    private String pointsVigilance;

    @Enumerated(EnumType.STRING)
    private NiveauRisque niveauRisque;

    @Column(length = 1000)
    private String justificationRisque;

    @Column(length = 1500)
    private String recommandations;
}
