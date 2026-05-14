package com.bloodmanagement.service;

import com.bloodmanagement.model.AppUser;
import com.bloodmanagement.repository.AppUserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AppUserService {
  private final AppUserRepository repo;
  private final PasswordEncoder encoder;

  public AppUserService(AppUserRepository repo, PasswordEncoder encoder) {
    this.repo = repo;
    this.encoder = encoder;
  }

  public List<AppUser> list() { return repo.findAll(); }
  public AppUser save(AppUser user) {
    if (user.getPassword() == null || user.getPassword().isBlank()) {
      user.setPassword("Password123");
    }
    if (!user.getPassword().startsWith("$2a$") && !user.getPassword().startsWith("$2b$") && !user.getPassword().startsWith("$2y$")) {
      user.setPassword(encoder.encode(user.getPassword()));
    }
    if (user.getStatus() == null || user.getStatus().isBlank()) {
      user.setStatus("Active");
    }
    user.setRole(normalizeRole(user.getRole()));
    return repo.save(user);
  }

  public AppUser update(Long id, AppUser data) {
    return repo.findById(id).map(u -> {
      u.setFullName(data.getFullName());
      u.setEmail(data.getEmail());
      u.setRole(normalizeRole(data.getRole()));
      u.setPhoneNumber(data.getPhoneNumber());
      u.setStatus(data.getStatus());
      if (data.getPassword() != null && !data.getPassword().isBlank()) {
        u.setPassword(encoder.encode(data.getPassword()));
      }
      return repo.save(u);
    }).orElse(null);
  }

  public boolean delete(Long id) {
    if (!repo.existsById(id)) return false;
    repo.deleteById(id);
    return true;
  }

  private String normalizeRole(String role) {
    if (role == null) return "donor";
    return switch (role.trim().toLowerCase()) {
      case "administrator", "admin" -> "admin";
      case "lab technician", "lab_technician" -> "lab_technician";
      case "blood bank manager", "manager" -> "admin";
      case "receptionist", "requester" -> "requester";
      default -> role.trim().toLowerCase().replace(" ", "_");
    };
  }
}
