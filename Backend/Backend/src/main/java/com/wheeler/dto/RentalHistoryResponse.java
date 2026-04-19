package com.wheeler.dto;

import lombok.Data;

import java.util.List;

@Data
public class RentalHistoryResponse {

    private Long userId;
    private List<BookingResponse> recentBookings;
    private double totalSpent;
    private int totalBookings;
    private int completedBookings;

    public RentalHistoryResponse(Long userId, List<BookingResponse> recentBookings,
                           double totalSpent, int totalBookings, int completedBookings) {
        this.userId = userId;
        this.recentBookings = recentBookings;
        this.totalSpent = totalSpent;
        this.totalBookings = totalBookings;
        this.completedBookings = completedBookings;
    }
}