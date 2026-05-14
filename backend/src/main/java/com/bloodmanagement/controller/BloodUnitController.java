package com.bloodmanagement.controller;

import com.bloodmanagement.model.BloodUnit;
import com.bloodmanagement.service.BloodUnitService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/inventory")
public class BloodUnitController {

    private final BloodUnitService service;

    public BloodUnitController(BloodUnitService service) {
        this.service = service;
    }

    @GetMapping
    public List<BloodUnit> list() {
        return service.list();
    }

    /** Returns blood units expiring within the next 7 days — supports TC09 */
    @GetMapping("/expiry-alerts")
    public List<BloodUnit> expiryAlerts() {
        return service.getExpiringUnits(7);
    }

    @PostMapping
    public ResponseEntity<BloodUnit> create(@RequestBody BloodUnit unit) {
        return ResponseEntity.status(201).body(service.save(unit));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return service.delete(id)
            ? ResponseEntity.noContent().build()
            : ResponseEntity.notFound().build();
    }
}
