package com.wheeler.dto;

import com.wheeler.entity.Vehicle.VehicleCategory;
import com.wheeler.entity.Vehicle.VehicleStatus;
import lombok.Data;

@Data
public class VehicleResponse {

    private Long id;
    private String registrationNumber;
    private VehicleCategory category;
    private String brand;
    private String model;
    private Integer year;
    private VehicleStatus status;
    private String location;
    private String description;
    private String imageUrl;
}