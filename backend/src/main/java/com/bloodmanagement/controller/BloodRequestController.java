package com.bloodmanagement.controller;

import com.bloodmanagement.model.BloodRequest;
import com.bloodmanagement.service.BloodRequestService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/requests")
public class BloodRequestController {
  private final BloodRequestService service;
  public BloodRequestController(BloodRequestService service) { this.service = service; }
  @GetMapping
  public List<BloodRequest> list() { return service.list(); }
  @PostMapping
  public ResponseEntity<BloodRequest> create(@RequestBody BloodRequest request) {
    return ResponseEntity.status(201).body(service.save(request));
  }
  @PutMapping("/{id}/status")
  public ResponseEntity<BloodRequest> updateStatus(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
    BloodRequest updated = service.updateStatus(id, body.get("status"), body.get("notes"));
    return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
  }
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    return service.delete(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
  }
}
