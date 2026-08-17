package com.bank.finance.service;

import com.bank.finance.dto.ClientDto;
import com.bank.finance.entity.Client;
import com.bank.finance.exception.RessourceNonTrouveeException;
import com.bank.finance.repository.ClientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ClientService {

    private final ClientRepository clientRepository;

    public List<ClientDto> listerTous() {
        return clientRepository.findAll().stream().map(this::versDto).toList();
    }

    public ClientDto obtenirParId(Long id) {
        return versDto(trouverOuLever(id));
    }

    public List<ClientDto> rechercher(String motCle) {
        return clientRepository.rechercher(motCle).stream().map(this::versDto).toList();
    }

    public ClientDto creer(ClientDto dto) {
        if (clientRepository.existsByEmail(dto.email())) {
            throw new IllegalArgumentException("Un client existe deja avec cet email.");
        }
        if (dto.cin() != null && clientRepository.existsByCin(dto.cin())) {
            throw new IllegalArgumentException("Un client existe deja avec ce CIN.");
        }

        Client client = Client.builder()
                .nom(dto.nom())
                .prenom(dto.prenom())
                .cin(dto.cin())
                .dateNaissance(dto.dateNaissance())
                .email(dto.email())
                .telephone(dto.telephone())
                .adresse(dto.adresse())
                .profession(dto.profession())
                .build();

        return versDto(clientRepository.save(client));
    }

    public ClientDto modifier(Long id, ClientDto dto) {
        Client client = trouverOuLever(id);

        client.setNom(dto.nom());
        client.setPrenom(dto.prenom());
        client.setCin(dto.cin());
        client.setDateNaissance(dto.dateNaissance());
        client.setEmail(dto.email());
        client.setTelephone(dto.telephone());
        client.setAdresse(dto.adresse());
        client.setProfession(dto.profession());

        return versDto(clientRepository.save(client));
    }

    public void supprimer(Long id) {
        Client client = trouverOuLever(id);
        clientRepository.delete(client);
    }

    private Client trouverOuLever(Long id) {
        return clientRepository.findById(id)
                .orElseThrow(() -> new RessourceNonTrouveeException("Client introuvable, id=" + id));
    }

    private ClientDto versDto(Client c) {
        return new ClientDto(c.getId(), c.getNom(), c.getPrenom(), c.getCin(),
                c.getDateNaissance(), c.getEmail(), c.getTelephone(), c.getAdresse(), c.getProfession());
    }
}
