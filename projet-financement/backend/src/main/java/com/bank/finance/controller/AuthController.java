package com.bank.finance.controller;

import com.bank.finance.dto.AuthDtos.AuthResponse;
import com.bank.finance.dto.AuthDtos.LoginRequest;
import com.bank.finance.dto.UtilisateurDtos.SetupAdminRequest;
import com.bank.finance.dto.UtilisateurDtos.SetupStatusResponse;
import com.bank.finance.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    // Appele par le frontend avant d'afficher l'ecran de connexion : indique
    // si la base est vide (aucun administrateur) et si l'ecran de creation
    // du premier compte admin doit etre affiche a la place du login.
    @GetMapping("/setup-status")
    public ResponseEntity<SetupStatusResponse> statutInitialisation() {
        return ResponseEntity.ok(new SetupStatusResponse(authService.setupRequis()));
    }

    // Cree le tout premier compte Administrateur. Endpoint volontairement
    // public (aucun utilisateur n'existe encore pour s'authentifier au tout
    // premier demarrage), mais se verrouille automatiquement des qu'un
    // administrateur existe deja (voir AuthService.setupAdmin).
    @PostMapping("/setup-admin")
    public ResponseEntity<AuthResponse> creerPremierAdmin(@Valid @RequestBody SetupAdminRequest request) {
        return ResponseEntity.ok(authService.setupAdmin(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
