package com.bank.finance.controller;

import com.bank.finance.dto.ClientDto;
import com.bank.finance.service.ClientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Accessible aux conseillers et administrateurs (tout utilisateur authentifie)
@RestController
@RequestMapping("/api/clients")
@RequiredArgsConstructor
public class ClientController {

    private final ClientService clientService;

    @GetMapping
    public ResponseEntity<List<ClientDto>> lister(
            @RequestParam(required = false) String recherche) {
        if (recherche != null && !recherche.isBlank()) {
            return ResponseEntity.ok(clientService.rechercher(recherche));
        }
        return ResponseEntity.ok(clientService.listerTous());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ClientDto> obtenir(@PathVariable Long id) {
        return ResponseEntity.ok(clientService.obtenirParId(id));
    }

    @PostMapping
    public ResponseEntity<ClientDto> creer(@Valid @RequestBody ClientDto dto) {
        return ResponseEntity.ok(clientService.creer(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClientDto> modifier(@PathVariable Long id, @Valid @RequestBody ClientDto dto) {
        return ResponseEntity.ok(clientService.modifier(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimer(@PathVariable Long id) {
        clientService.supprimer(id);
        return ResponseEntity.noContent().build();
    }
}
