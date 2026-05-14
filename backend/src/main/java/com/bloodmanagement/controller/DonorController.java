package com.bloodmanagement.controller;

import com.bloodmanagement.model.Donor;
import com.bloodmanagement.service.DonorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/donors")
public class DonorController {
  private final DonorService service;
  public DonorController(DonorService service) { this.service = service; }
  @GetMapping
  public List<Donor> list() { return service.list(); }
  @PostMapping
  public ResponseEntity<Donor> create(@RequestBody Donor donor) {
    return ResponseEntity.status(201).body(service.save(donor));
  }
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    return service.delete(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
  }
}
