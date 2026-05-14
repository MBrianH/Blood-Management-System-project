package com.bloodmanagement.controller;

import com.bloodmanagement.model.AppUser;
import com.bloodmanagement.service.AppUserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class AppUserController {
  private final AppUserService service;
  public AppUserController(AppUserService service) { this.service = service; }
  @GetMapping
  public List<AppUser> list() { return service.list(); }
  @PostMapping
  public ResponseEntity<AppUser> create(@RequestBody AppUser user) {
    return ResponseEntity.status(201).body(service.save(user));
  }
  @PutMapping("/{id}")
  public ResponseEntity<AppUser> update(@PathVariable Long id, @RequestBody AppUser user) {
    AppUser updated = service.update(id, user);
    return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
  }
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    return service.delete(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
  }
}
