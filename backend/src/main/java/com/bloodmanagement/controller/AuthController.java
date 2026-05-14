package com.bloodmanagement.controller;

import com.bloodmanagement.model.AppUser;
import com.bloodmanagement.repository.AppUserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

  private final AppUserRepository repo;
  private final PasswordEncoder encoder;
  private final JwtUtil jwt;

  public AuthController(AppUserRepository repo, PasswordEncoder encoder, JwtUtil jwt) {
    this.repo = repo; this.encoder = encoder; this.jwt = jwt;
  }

  @PostMapping("/register")
  public ResponseEntity<?> register(@RequestBody AuthRequest req) {
    if (repo.existsByEmail(req.getEmail()))
      return ResponseEntity.badRequest().body(Map.of("error", "An account with this email already exists"));
    AppUser user = new AppUser();
    user.setFullName(req.getName());
    user.setEmail(req.getEmail());
    user.setPassword(encoder.encode(req.getPassword()));
    user.setRole(req.getRole());
    user.setStatus("Active");
    repo.save(user);
    String token = jwt.generate(user.getEmail());
    return ResponseEntity.ok(new AuthResponse(token, user.getFullName(), user.getEmail(), user.getRole()));
  }

  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody AuthRequest req) {
    return repo.findByEmail(req.getEmail())
        .filter(u -> encoder.matches(req.getPassword(), u.getPassword()))
        .map(u -> ResponseEntity.ok(new AuthResponse(jwt.generate(u.getEmail()), u.getFullName(), u.getEmail(), u.getRole())))
        .orElse(ResponseEntity.status(401).build());
  }

  @PostMapping("/forgot-password")
  public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> body) {
    String email = body.get("email");
    if (!repo.existsByEmail(email))
      return ResponseEntity.badRequest().body(Map.of("error", "No account found with this email address."));
    return ResponseEntity.ok(Map.of("message", "Email verified"));
  }

  @PostMapping("/reset-password")
  public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> body) {
    String email = body.get("email");
    String newPassword = body.get("newPassword");
    return repo.findByEmail(email).map(u -> {
      u.setPassword(encoder.encode(newPassword));
      repo.save(u);
      return ResponseEntity.ok(Map.of("message", "Password reset successfully"));
    }).orElse(ResponseEntity.badRequest().build());
  }

  @PostMapping("/change-password")
  public ResponseEntity<?> changePassword(@RequestBody Map<String, String> body,
                                           @RequestHeader("Authorization") String authHeader) {
    String token = authHeader.replace("Bearer ", "");
    if (!jwt.isValid(token)) return ResponseEntity.status(401).build();
    String email = jwt.extractEmail(token);
    return repo.findByEmail(email).map(u -> {
      if (!encoder.matches(body.get("currentPassword"), u.getPassword()))
        return ResponseEntity.badRequest().body(Map.of("error", "Current password is incorrect."));
      u.setPassword(encoder.encode(body.get("newPassword")));
      repo.save(u);
      return ResponseEntity.ok(Map.of("message", "Password changed successfully"));
    }).orElse(ResponseEntity.status(404).build());
  }
}
