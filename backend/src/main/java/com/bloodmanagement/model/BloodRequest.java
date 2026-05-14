package com.bloodmanagement.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class BloodRequest {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String requestId;
  private String hospitalId;
  private String hospitalName;
  private String bloodGroup;
  private Integer quantity;
  private String urgencyLevel;
  private LocalDate requestDate;
  private String status;
  private String notes;
  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }
  public String getRequestId() { return requestId; }
  public void setRequestId(String requestId) { this.requestId = requestId; }
  public String getHospitalId() { return hospitalId; }
  public void setHospitalId(String hospitalId) { this.hospitalId = hospitalId; }
  public String getHospitalName() { return hospitalName; }
  public void setHospitalName(String hospitalName) { this.hospitalName = hospitalName; }
  public String getBloodGroup() { return bloodGroup; }
  public void setBloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; }
  public Integer getQuantity() { return quantity; }
  public void setQuantity(Integer quantity) { this.quantity = quantity; }
  public String getUrgencyLevel() { return urgencyLevel; }
  public void setUrgencyLevel(String urgencyLevel) { this.urgencyLevel = urgencyLevel; }
  public LocalDate getRequestDate() { return requestDate; }
  public void setRequestDate(LocalDate requestDate) { this.requestDate = requestDate; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
  public String getNotes() { return notes; }
  public void setNotes(String notes) { this.notes = notes; }
}
