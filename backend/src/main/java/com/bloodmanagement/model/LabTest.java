package com.bloodmanagement.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class LabTest {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String bloodUnitId;
  private String testType;
  private String testResult;
  private String testedBy;
  private LocalDate testDate;
  private String notes;
  private String status;
  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }
  public String getBloodUnitId() { return bloodUnitId; }
  public void setBloodUnitId(String bloodUnitId) { this.bloodUnitId = bloodUnitId; }
  public String getTestType() { return testType; }
  public void setTestType(String testType) { this.testType = testType; }
  public String getTestResult() { return testResult; }
  public void setTestResult(String testResult) { this.testResult = testResult; }
  public String getTestedBy() { return testedBy; }
  public void setTestedBy(String testedBy) { this.testedBy = testedBy; }
  public LocalDate getTestDate() { return testDate; }
  public void setTestDate(LocalDate testDate) { this.testDate = testDate; }
  public String getNotes() { return notes; }
  public void setNotes(String notes) { this.notes = notes; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
}
