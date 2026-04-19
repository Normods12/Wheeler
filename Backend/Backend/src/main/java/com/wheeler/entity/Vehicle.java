package com.wheeler.entity;

import com.sarisa.rentals.entity.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Data
@EqualsAndHashCode(callSuper = true)
public class Vehicle extends BaseEntity {

    @Column(nullable = false, unique = true)
    private String registrationNumber;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VehicleCategory category;

    @Column(nullable = false)
    private String brand;

    @Column(nullable = false)
    private String model;

    @Column(nullable = false)
    private Integer year;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private VehicleStatus status = VehicleStatus.AVAILABLE;

    @Column(nullable = true)
    private String location;

    @Column(nullable = true)
    private String description;

    @Column(nullable = true)
    private String imageUrl;

    @Column(nullable = false)
    private Boolean isDeleted = false;

    public enum VehicleCategory {
        SCOOTER, MOTORCYCLE, EV
    }

    public enum VehicleStatus {
        AVAILABLE, BOOKED, MAINTENANCE, OUT_OF_SERVICE
    }
}