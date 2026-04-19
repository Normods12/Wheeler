package com.wheeler.service;

import com.wheeler.dto.BookingResponse;
import com.wheeler.dto.RentalHistoryResponse;
import com.wheeler.entity.Booking;
import com.wheeler.entity.Booking.BookingStatus;
import com.wheeler.entity.Users;
import com.wheeler.entity.Vehicle;
import com.wheeler.repository.BookingRepository;
import com.wheeler.repository.UserRepo;
import com.wheeler.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private UserRepo userRepository;

    public RentalHistoryResponse generateUserRentalHistory(Long userId, int limit) {
        List<Booking> bookings = bookingRepository.findByUserId(userId);

        List<BookingResponse> recentBookings = bookings.stream()
                .sorted((b1, b2) -> b2.getCreatedAt().compareTo(b1.getCreatedAt()))
                .limit(limit)
                .map(this::toBookingResponse)
                .collect(Collectors.toList());

        double totalSpent = bookings.stream()
                .mapToDouble(b -> b.getTotalAmount().doubleValue())
                .sum();

        int totalBookings = bookings.size();
        int completedBookings = (int) bookings.stream()
                .filter(b -> b.getStatus() == BookingStatus.COMPLETED)
                .count();

        return new RentalHistoryResponse(userId, recentBookings, totalSpent, totalBookings, completedBookings);
    }

    public List<BookingResponse> calculateOverdueBookings() {
        LocalDateTime threshold = LocalDateTime.now().minusHours(2);

        List<Booking> overdueBookings = bookingRepository.findAll().stream()
                .filter(b -> (b.getStatus() == BookingStatus.CONFIRMED || b.getStatus() == BookingStatus.ACTIVE))
                .filter(b -> b.getEndDate().isBefore(threshold))
                .collect(Collectors.toList());

        return overdueBookings.stream()
                .map(this::toBookingResponse)
                .collect(Collectors.toList());
    }

    private BookingResponse toBookingResponse(Booking booking) {
        BookingResponse response = new BookingResponse();
        response.setId(booking.getId());
        response.setUserId(booking.getUserId());
        response.setVehicleId(booking.getVehicleId());
        response.setStartDate(booking.getStartDate());
        response.setEndDate(booking.getEndDate());
        response.setStatus(booking.getStatus());
        response.setTotalAmount(booking.getTotalAmount());
        return response;
    }
}