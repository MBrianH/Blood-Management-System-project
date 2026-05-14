package com.bloodmanagement.service;

import com.bloodmanagement.model.BloodUnit;
import com.bloodmanagement.repository.BloodUnitRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class BloodUnitService {

    private final BloodUnitRepository repo;

    public BloodUnitService(BloodUnitRepository repo) {
        this.repo = repo;
    }

    public List<BloodUnit> list() {
        return repo.findAll();
    }

    public BloodUnit save(BloodUnit unit) {
        return repo.save(unit);
    }

    public boolean delete(Long id) {
        if (!repo.existsById(id)) return false;
        repo.deleteById(id);
        return true;
    }

    /** Returns units whose expiry date is within the next {@code days} days from today */
    public List<BloodUnit> getExpiringUnits(int days) {
        LocalDate today = LocalDate.now();
        LocalDate threshold = today.plusDays(days);
        return repo.findAll().stream()
            .filter(u -> u.getExpiryDate() != null
                      && !u.getExpiryDate().isBefore(today)
                      && !u.getExpiryDate().isAfter(threshold))
            .toList();
    }
}
