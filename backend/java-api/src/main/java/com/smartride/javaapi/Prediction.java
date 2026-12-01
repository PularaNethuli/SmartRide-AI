package com.smartride.javaapi;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "predictions")
public class Prediction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT")
    private String inputData;

    private Double predictedRentals;

    private LocalDateTime createdAt;

    // Default constructor
    public Prediction() {
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public String getInputData() {
        return inputData;
    }

    public void setInputData(String inputData) {
        this.inputData = inputData;
    }

    public Double getPredictedRentals() {
        return predictedRentals;
    }

    public void setPredictedRentals(Double predictedRentals) {
        this.predictedRentals = predictedRentals;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}