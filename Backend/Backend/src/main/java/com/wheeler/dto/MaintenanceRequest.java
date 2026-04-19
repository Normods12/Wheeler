package com.wheeler.dto;

import com.wheeler.entity.MaintenanceRecord.MaintenanceType;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MaintenanceRequest {

    @NotNull(message = "Scheduled date is required")
    private LocalDate scheduledDate;

    @NotNull(message = "Maintenance type is required")
    private MaintenanceType type;

    private String notes;
}