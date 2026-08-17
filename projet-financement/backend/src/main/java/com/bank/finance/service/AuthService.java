package com.bank.finance.service;

import com.bank.finance.dto.AuthDtos.AuthResponse;
import com.bank.finance.dto.AuthDtos.LoginRequest;
import com.bank.finance.dto.UtilisateurDtos.SetupAdminRequest;
import com.bank.finance.entity.Role;
import com.bank.finance.entity.Utilisateur;
import com.bank.finance.repository.UtilisateurRepository;
import com.bank.finance.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    // true tant qu'aucun compte ADMINISTRATEUR n'existe en base :
    // le frontend doit alors afficher l'ecran de creation du premier admin
    // avant d'autoriser l'acces a l'ecran de connexion.
    public boolean setupRequis() {
        return !utilisateurRepository.existsByRole(Role.ADMINISTRATEUR);
    }

    // Cree le tout premier compte Administrateur. Se verrouille automatiquement
    // des qu'un administrateur existe deja (pour ne jamais devenir une porte
    // d'entree "creer un admin" ouverte a tous en production).
    public AuthResponse setupAdmin(SetupAdminRequest request) {
        if (utilisateurRepository.existsByRole(Role.ADMINISTRATEUR)) {
            throw new IllegalStateException(
                    "Un compte administrateur existe deja. L'initialisation n'est plus disponible.");
        }
        if (utilisateurRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Un utilisateur existe deja avec cet email.");
        }

        Utilisateur admin = Utilisateur.builder()
                .nom(request.nom())
                .prenom(request.prenom())
                .email(request.email())
                .motDePasse(passwordEncoder.encode(request.motDePasse()))
                .role(Role.ADMINISTRATEUR)
                .actif(true)
                .build();

        utilisateurRepository.save(admin);

        String token = jwtService.generateToken(admin);
        return new AuthResponse(token, admin.getEmail(), admin.getNom(),
                admin.getPrenom(), admin.getRole());
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.motDePasse())
        );

        Utilisateur utilisateur = utilisateurRepository.findByEmail(request.email())
                .orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable."));

        String token = jwtService.generateToken(utilisateur);
        return new AuthResponse(token, utilisateur.getEmail(), utilisateur.getNom(),
                utilisateur.getPrenom(), utilisateur.getRole());
    }
}
