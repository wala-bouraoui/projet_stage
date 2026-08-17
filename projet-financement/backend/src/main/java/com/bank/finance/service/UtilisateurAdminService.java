package com.bank.finance.service;

import com.bank.finance.dto.UtilisateurDtos.CreateUtilisateurRequest;
import com.bank.finance.dto.UtilisateurDtos.UpdateUtilisateurRequest;
import com.bank.finance.dto.UtilisateurDtos.UtilisateurDto;
import com.bank.finance.entity.Role;
import com.bank.finance.entity.Utilisateur;
import com.bank.finance.exception.RessourceNonTrouveeException;
import com.bank.finance.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

// Gestion des comptes utilisateurs (Administrateur / Conseiller bancaire),
// reservee a l'Administrateur - cf. cahier des charges, module
// "Gestion des utilisateurs" : CRUD, activation/desactivation,
// attribution du role. Un conseiller ne peut pas creer son propre compte.
@Service
@RequiredArgsConstructor
public class UtilisateurAdminService {

    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;

    public List<UtilisateurDto> listerTous() {
        return utilisateurRepository.findAllByOrderByNomAscPrenomAsc().stream().map(this::versDto).toList();
    }

    public UtilisateurDto obtenirParId(Long id) {
        return versDto(trouverOuLever(id));
    }

    public UtilisateurDto creer(CreateUtilisateurRequest request) {
        if (utilisateurRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Un utilisateur existe deja avec cet email.");
        }

        Utilisateur utilisateur = Utilisateur.builder()
                .nom(request.nom())
                .prenom(request.prenom())
                .email(request.email())
                .motDePasse(passwordEncoder.encode(request.motDePasse()))
                .role(Role.valueOf(request.role()))
                .actif(true)
                .build();

        return versDto(utilisateurRepository.save(utilisateur));
    }

    public UtilisateurDto modifier(Long id, UpdateUtilisateurRequest request) {
        Utilisateur utilisateur = trouverOuLever(id);
        utilisateur.setNom(request.nom());
        utilisateur.setPrenom(request.prenom());
        utilisateur.setRole(Role.valueOf(request.role()));
        return versDto(utilisateurRepository.save(utilisateur));
    }

    public UtilisateurDto changerActivation(Long id, boolean actif, String emailAdminConnecte) {
        Utilisateur utilisateur = trouverOuLever(id);
        if (!actif && utilisateur.getEmail().equalsIgnoreCase(emailAdminConnecte)) {
            throw new IllegalArgumentException("Vous ne pouvez pas desactiver votre propre compte.");
        }
        utilisateur.setActif(actif);
        return versDto(utilisateurRepository.save(utilisateur));
    }

    public void supprimer(Long id, String emailAdminConnecte) {
        Utilisateur utilisateur = trouverOuLever(id);
        if (utilisateur.getEmail().equalsIgnoreCase(emailAdminConnecte)) {
            throw new IllegalArgumentException("Vous ne pouvez pas supprimer votre propre compte.");
        }
        utilisateurRepository.delete(utilisateur);
    }

    private Utilisateur trouverOuLever(Long id) {
        return utilisateurRepository.findById(id)
                .orElseThrow(() -> new RessourceNonTrouveeException("Utilisateur introuvable, id=" + id));
    }

    private UtilisateurDto versDto(Utilisateur u) {
        return new UtilisateurDto(u.getId(), u.getNom(), u.getPrenom(), u.getEmail(), u.getRole(), u.isActif());
    }
}
