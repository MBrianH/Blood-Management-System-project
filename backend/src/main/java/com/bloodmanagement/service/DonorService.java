package com.bloodmanagement.service;

import com.bloodmanagement.model.Donor;
import com.bloodmanagement.repository.DonorRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DonorService {
  private final DonorRepository repo;
  public DonorService(DonorRepository repo) { this.repo = repo; }
  public List<Donor> list() { return repo.findAll(); }
  public Donor save(Donor donor) { return repo.save(donor); }
  public boolean delete(Long id) {
    if (!repo.existsById(id)) return false;
    repo.deleteById(id);
    return true;
  }
}
