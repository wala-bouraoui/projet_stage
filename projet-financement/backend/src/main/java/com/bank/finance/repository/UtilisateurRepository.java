package com.bank.finance.repository;

import com.bank.finance.entity.Role;
import com.bank.finance.entity.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {
    Optional<Utilisateur> findByEmail(String email);
    boolean existsByEmail(String email);

    // Utilise pour savoir si l'application a deja ete initialisee
    // (au moins un compte ADMINISTRATEUR existant).
    boolean existsByRole(Role role);

    List<Utilisateur> findAllByOrderByNomAscPrenomAsc();
}
