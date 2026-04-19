package com.wheeler.dto;

import com.wheeler.entity.Vehicle.VehicleCategory;
import com.wheeler.entity.Vehicle.VehicleStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class VehicleRequest {

    @NotBlank(message = "Registration number is required")
    private String registrationNumber;

    @NotNull(message = "Category is required")
    private VehicleCategory category;

    @NotBlank(message = "Brand is required")
    private String brand;

    @NotBlank(message = "Model is required")
    private String model;

    @NotNull(message = "Year is required")
    @Positive(message = "Year must be positive")
    private Integer year;

    private VehicleStatus status;

    private String location;

    private String description;

    private String imageUrl;

    private BigDecimal hourlyRate;

    private BigDecimal dailyRate;

    private BigDecimal weeklyRate;
}