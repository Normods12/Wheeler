package com.wheeler.dto;

import lombok.Data;

import java.util.List;

@Data
public class AvailabilityResponse {

    private boolean isAvailable;
    private List<BookingResponse> conflictingBookings;
    private String message;

    public AvailabilityResponse(boolean isAvailable, List<BookingResponse> conflictingBookings) {
        this.isAvailable = isAvailable;
        this.conflictingBookings = conflictingBookings;
        this.message = isAvailable ? "Vehicle is available" : "Vehicle is not available for the requested dates";
    }
}