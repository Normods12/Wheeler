package com.wheeler.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ExtensionRequest {

    @NotNull(message = "New end date is required")
    private LocalDateTime newEndDate;
}