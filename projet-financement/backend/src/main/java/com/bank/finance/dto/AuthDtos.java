package com.bank.finance.dto;

import com.bank.finance.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class AuthDtos {

    public record LoginRequest(
            @NotBlank @Email String email,
            @NotBlank String motDePasse
    ) {}

    public record AuthResponse(
            String token,
            String email,
            String nom,
            String prenom,
            Role role
    ) {}
}
