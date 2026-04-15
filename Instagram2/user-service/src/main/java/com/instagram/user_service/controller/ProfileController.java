package com.instagram.user_service.controller;

import com.instagram.user_service.entity.Profile;
import com.instagram.user_service.repository.ProfileRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class ProfileController {
    private final ProfileRepository repository;

    public ProfileController(ProfileRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public ResponseEntity<Profile> create(@RequestBody Profile profile) {
        return ResponseEntity.ok(repository.save(profile));
    }

    @GetMapping("/{userId}")
    public ResponseEntity<Profile> getByUserId(@PathVariable Long userId) {
        return ResponseEntity.ok(repository.findByUserId(userId).orElseThrow());
    }

    @GetMapping("/username/{username}")
    public ResponseEntity<Profile> getByUsername(@PathVariable String username) {
        return ResponseEntity.ok(repository.findByUsername(username).orElseThrow());
    }

    @PutMapping("/{userId}")
    public ResponseEntity<Profile> update(@PathVariable Long userId, @RequestBody Profile payload) {
        Profile profile = repository.findByUserId(userId).orElseThrow();
        profile.setBio(payload.getBio());
        profile.setProfileImageUrl(payload.getProfileImageUrl());
        return ResponseEntity.ok(repository.save(profile));
    }
}
