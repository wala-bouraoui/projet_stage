package com.bank.finance.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Entite preparee pour le module "Gestion des demandes de financement"
 * (developpement complet prevu a l'etape suivante).
 */
@Entity
@Table(name = "demandes_financement")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DemandeFinancement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "client_id", nullable = false)
    private Client client;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TypeFinancement typeFinancement;

    @Column(nullable = false)
    private BigDecimal montantDemande;

    @Column(nullable = false)
    private Integer dureeSouhaiteeMois;

    @Column(nullable = false)
    private BigDecimal revenuMensuel;

    @Column(nullable = false)
    private BigDecimal chargesMensuelles;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SituationProfessionnelle situationProfessionnelle;

    @Column(length = 1000)
    private String objetFinancement;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private StatutDemande statut = StatutDemande.EN_ATTENTE;

    @Builder.Default
    private LocalDateTime dateCreation = LocalDateTime.now();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "conseiller_id")
    private Utilisateur conseiller;

    @OneToMany(mappedBy = "demande", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<AnalyseIA> analyses = new ArrayList<>();
}
