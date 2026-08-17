package com.bank.finance.dto;

import com.bank.finance.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class UtilisateurDtos {

    // Vue exposee au frontend (jamais le mot de passe)
    public record UtilisateurDto(
            Long id,
            String nom,
            String prenom,
            String email,
            Role role,
            boolean actif
    ) {}

    // Creation d'un compte par l'Administrateur (conseiller ou admin)
    public record CreateUtilisateurRequest(
            @NotBlank String nom,
            @NotBlank String prenom,
            @NotBlank @Email String email,
            @NotBlank @Size(min = 6, message = "doit contenir au moins 6 caracteres") String motDePasse,
            @NotBlank String role // "ADMINISTRATEUR" ou "CONSEILLER_BANCAIRE"
    ) {}

    // Modification d'un compte existant (nom, prenom, role) - pas le mot de passe ici
    public record UpdateUtilisateurRequest(
            @NotBlank String nom,
            @NotBlank String prenom,
            @NotBlank String role
    ) {}

    // Creation du tout premier compte administrateur (base vide)
    public record SetupAdminRequest(
            @NotBlank String nom,
            @NotBlank String prenom,
            @NotBlank @Email String email,
            @NotBlank @Size(min = 6, message = "doit contenir au moins 6 caracteres") String motDePasse
    ) {}

    // Indique au frontend si l'ecran d'initialisation doit etre affiche
    public record SetupStatusResponse(boolean setupRequis) {}

    public record ActivationRequest(boolean actif) {}
}
