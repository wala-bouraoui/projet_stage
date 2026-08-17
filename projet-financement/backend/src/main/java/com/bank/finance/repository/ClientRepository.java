package com.bank.finance.repository;

import com.bank.finance.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ClientRepository extends JpaRepository<Client, Long> {

    boolean existsByEmail(String email);
    boolean existsByCin(String cin);

    // Recherche multicritere : nom, prenom, email ou CIN (insensible a la casse)
    @Query("""
           SELECT c FROM Client c
           WHERE (:mot IS NULL OR :mot = ''
                  OR LOWER(c.nom) LIKE LOWER(CONCAT('%', :mot, '%'))
                  OR LOWER(c.prenom) LIKE LOWER(CONCAT('%', :mot, '%'))
                  OR LOWER(c.email) LIKE LOWER(CONCAT('%', :mot, '%'))
                  OR LOWER(c.cin) LIKE LOWER(CONCAT('%', :mot, '%')))
           """)
    List<Client> rechercher(@Param("mot") String motCle);
}
