package com.kurikulum.crud.controller;

import com.kurikulum.crud.entity.User;
import com.kurikulum.crud.repository.UserRepository;
import lombok.Data;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody LoginRequest req) {
        var userOpt = userRepository.findByUsername(req.getUsername());
        if (userOpt.isEmpty()) {
            return Map.of("success", false, "message", "User tidak ditemukan");
        }
        if (req.getPassword() == null || req.getPassword().isBlank()) {
            return Map.of("success", false, "message", "Password wajib diisi");
        }

        User user = userOpt.get(); // <-- pastikan variabelnya "user", bukan "usser"
        // DEV ONLY: lewati cek password hash
        return Map.of(
                "success", true,
                "token", "dummy-token",
                "role", user.getRole(),
                "user", Map.of(
                        "id", user.getId(),
                        "username", user.getUsername(),
                        "email", user.getEmail(),
                        "nama", user.getNama(),
                        "role", user.getRole()
                )
        );
    }

    @Data
    public static class LoginRequest {
        private String username;
        private String password;
    }
}
