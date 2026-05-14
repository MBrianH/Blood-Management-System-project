package com.bloodmanagement.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class BloodUnit {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String unitId;
  private String bloodGroup;
  private Integer quantity;
  private LocalDate expiryDate;
  private String status;
  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }
  public String getUnitId() { return unitId; }
  public void setUnitId(String unitId) { this.unitId = unitId; }
  public String getBloodGroup() { return bloodGroup; }
  public void setBloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; }
  public Integer getQuantity() { return quantity; }
  public void setQuantity(Integer quantity) { this.quantity = quantity; }
  public LocalDate getExpiryDate() { return expiryDate; }
  public void setExpiryDate(LocalDate expiryDate) { this.expiryDate = expiryDate; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
}
