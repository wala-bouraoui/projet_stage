package com.bank.finance.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import java.time.LocalDate;

public record ClientDto(
        Long id,
        @NotBlank String nom,
        @NotBlank String prenom,
        String cin,
        LocalDate dateNaissance,
        @NotBlank @Email String email,
        String telephone,
        String adresse,
        String profession
) {}
