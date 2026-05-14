package com.bloodmanagement.controller;

import com.bloodmanagement.model.LabTest;
import com.bloodmanagement.service.LabTestService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/lab-tests")
public class LabTestController {
  private final LabTestService service;
  public LabTestController(LabTestService service) { this.service = service; }
  @GetMapping
  public List<LabTest> list() { return service.list(); }
  @PostMapping
  public ResponseEntity<LabTest> create(@RequestBody LabTest test) {
    return ResponseEntity.status(201).body(service.save(test));
  }
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    return service.delete(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
  }
}
