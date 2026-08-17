package com.bank.finance.controller;

import com.bank.finance.dto.UtilisateurDtos.ActivationRequest;
import com.bank.finance.dto.UtilisateurDtos.CreateUtilisateurRequest;
import com.bank.finance.dto.UtilisateurDtos.UpdateUtilisateurRequest;
import com.bank.finance.dto.UtilisateurDtos.UtilisateurDto;
import com.bank.finance.entity.Utilisateur;
import com.bank.finance.service.UtilisateurAdminService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Reserve a l'Administrateur : protege globalement par SecurityConfig
// (.requestMatchers("/api/admin/**").hasRole("ADMINISTRATEUR")).
@RestController
@RequestMapping("/api/admin/utilisateurs")
@RequiredArgsConstructor
public class AdminUtilisateurController {

    private final UtilisateurAdminService utilisateurAdminService;

    @GetMapping
    public ResponseEntity<List<UtilisateurDto>> lister() {
        return ResponseEntity.ok(utilisateurAdminService.listerTous());
    }

    @GetMapping("/{id}")
    public ResponseEntity<UtilisateurDto> obtenir(@PathVariable Long id) {
        return ResponseEntity.ok(utilisateurAdminService.obtenirParId(id));
    }

    @PostMapping
    public ResponseEntity<UtilisateurDto> creer(@Valid @RequestBody CreateUtilisateurRequest request) {
        return ResponseEntity.ok(utilisateurAdminService.creer(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<UtilisateurDto> modifier(@PathVariable Long id,
                                                     @Valid @RequestBody UpdateUtilisateurRequest request) {
        return ResponseEntity.ok(utilisateurAdminService.modifier(id, request));
    }

    // L'admin connecte est recupere depuis le token JWT (pas depuis l'URL)
    // pour empecher l'auto-desactivation / auto-suppression accidentelle.
    @PatchMapping("/{id}/activation")
    public ResponseEntity<UtilisateurDto> changerActivation(@PathVariable Long id,
                                                              @Valid @RequestBody ActivationRequest request,
                                                              @AuthenticationPrincipal Utilisateur adminConnecte) {
        return ResponseEntity.ok(
                utilisateurAdminService.changerActivation(id, request.actif(), adminConnecte.getEmail()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimer(@PathVariable Long id,
                                           @AuthenticationPrincipal Utilisateur adminConnecte) {
        utilisateurAdminService.supprimer(id, adminConnecte.getEmail());
        return ResponseEntity.noContent().build();
    }
}
