package com.bloodmanagement.service;

import com.bloodmanagement.model.LabTest;
import com.bloodmanagement.repository.LabTestRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LabTestService {
  private final LabTestRepository repo;
  public LabTestService(LabTestRepository repo) { this.repo = repo; }
  public List<LabTest> list() { return repo.findAll(); }
  public LabTest save(LabTest test) { return repo.save(test); }
  public boolean delete(Long id) {
    if (!repo.existsById(id)) return false;
    repo.deleteById(id);
    return true;
  }
}
