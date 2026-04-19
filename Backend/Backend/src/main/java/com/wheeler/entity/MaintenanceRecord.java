package com.wheeler.entity;

import com.sarisa.rentals.entity.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.time.LocalDate;

@Entity
@Data
@EqualsAndHashCode(callSuper = true)
public class MaintenanceRecord extends BaseEntity {

    @Column(nullable = false)
    private Long vehicleId;

    @Column(nullable = false)
    private LocalDate scheduledDate;

    @Column(nullable = true)
    private LocalDate completedDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MaintenanceType type;

    @Column(nullable = true)
    private String notes;

    @Column(nullable = false)
    private Boolean isCompleted = false;

    public enum MaintenanceType {
        ROUTINE_SERVICE, REPAIR, INSPECTION, OIL_CHANGE, TYRE_REPLACEMENT
    }
}