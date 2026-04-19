package com.wheeler.dto;

import com.wheeler.entity.Users;
import lombok.Data;

@Data
public class AuthResponse {

    private String token;
    private String refreshToken;
    private Long userId;
    private String email;
    private String firstName;
    private String role;

    public AuthResponse() {}

    public AuthResponse(String token, String refreshToken, Users user) {
        this.token = token;
        this.refreshToken = refreshToken;
        this.userId = user.getId();
        this.email = user.getEmail();
        this.firstName = user.getFirstName();
        this.role = user.getRole() != null ? user.getRole().name() : null;
    }
}