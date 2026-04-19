package com.wheeler.controller;

import com.wheeler.dto.BookingResponse;
import com.wheeler.dto.RentalHistoryResponse;
import com.wheeler.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/rental-history")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<RentalHistoryResponse> getRentalHistory(
            @RequestParam Long userId,
            @RequestParam(defaultValue = "10") int limit) {
        RentalHistoryResponse history = analyticsService.generateUserRentalHistory(userId, limit);
        return ResponseEntity.ok(history);
    }

    @GetMapping("/overdue")
    @PreAuthorize("hasAnyRole('ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<List<BookingResponse>> getOverdueBookings() {
        List<BookingResponse> overdueBookings = analyticsService.calculateOverdueBookings();
        return ResponseEntity.ok(overdueBookings);
    }
}