package com.bloodmanagement.service;

import com.bloodmanagement.model.BloodRequest;
import com.bloodmanagement.model.BloodUnit;
import com.bloodmanagement.repository.BloodRequestRepository;
import com.bloodmanagement.repository.BloodUnitRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BloodRequestService {

    private final BloodRequestRepository repo;
    private final BloodUnitRepository bloodUnitRepo;

    public BloodRequestService(BloodRequestRepository repo, BloodUnitRepository bloodUnitRepo) {
        this.repo = repo;
        this.bloodUnitRepo = bloodUnitRepo;
    }

    public List<BloodRequest> list() {
        return repo.findAll();
    }

    public BloodRequest save(BloodRequest request) {
        return repo.save(request);
    }

    /**
     * Updates the status of a blood request.
     * When status is Approved, deducts the requested quantity from matching blood units.
     */
    public BloodRequest updateStatus(Long id, String status, String notes) {
        return repo.findById(id).map(request -> {
            request.setStatus(status);
            if (notes != null) request.setNotes(notes);
            BloodRequest saved = repo.save(request);

            if ("Approved".equalsIgnoreCase(status)) {
                deductStock(request.getBloodGroup(), request.getQuantity());
            }

            return saved;
        }).orElse(null);
    }

    public boolean delete(Long id) {
        if (!repo.existsById(id)) return false;
        repo.deleteById(id);
        return true;
    }

    /**
     * Deducts the approved quantity from available blood units of the matching blood group.
     * Processes units in order, reducing each unit's quantity until the full amount is deducted.
     */
    private void deductStock(String bloodGroup, int quantityNeeded) {
        if (bloodGroup == null || quantityNeeded <= 0) return;

        List<BloodUnit> units = bloodUnitRepo.findAll().stream()
            .filter(u -> bloodGroup.equalsIgnoreCase(u.getBloodGroup())
                      && u.getQuantity() != null
                      && u.getQuantity() > 0)
            .toList();

        int remaining = quantityNeeded;
        for (BloodUnit unit : units) {
            if (remaining <= 0) break;
            int deduct = Math.min(unit.getQuantity(), remaining);
            unit.setQuantity(unit.getQuantity() - deduct);
            if (unit.getQuantity() == 0) unit.setStatus("Critical");
            bloodUnitRepo.save(unit);
            remaining -= deduct;
        }
    }
}
