package com.bloodmanagement.repository;

import com.bloodmanagement.model.BloodUnit;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BloodUnitRepository extends JpaRepository<BloodUnit, Long> {
}
