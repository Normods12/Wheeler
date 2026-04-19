package com.wheeler.dto;

import com.wheeler.entity.Booking.BookingStatus;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class BookingResponse {

    private Long id;
    private Long userId;
    private Long vehicleId;
    private String vehicleName;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private BookingStatus status;
    private BigDecimal totalAmount;
    private LocalDateTime confirmedAt;
    private LocalDateTime completedAt;
    private LocalDateTime cancelledAt;
}