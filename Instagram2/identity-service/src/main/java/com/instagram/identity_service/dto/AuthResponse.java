package com.instagram.identity_service.dto;

public record AuthResponse(String token, Long userId, String username) {

}
