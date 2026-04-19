package com.wheeler.service;

import com.wheeler.dto.AvailabilityRequest;
import com.wheeler.dto.AvailabilityResponse;
import com.wheeler.dto.BookingResponse;
import com.wheeler.entity.Booking;
import com.wheeler.entity.Vehicle;
import com.wheeler.entity.Vehicle.VehicleStatus;
import com.wheeler.repository.BookingRepository;
import com.wheeler.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AvailabilityService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    public AvailabilityResponse checkAvailability(AvailabilityRequest request) {
        Vehicle vehicle = vehicleRepository.findById(request.getVehicleId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Vehicle not found"));

        if (vehicle.getStatus() == VehicleStatus.MAINTENANCE || vehicle.getStatus() == VehicleStatus.OUT_OF_SERVICE) {
            return new AvailabilityResponse(false, List.of());
        }

        List<Booking> overlappingBookings = bookingRepository.findOverlappingBookings(
                request.getVehicleId(),
                request.getStartDate(),
                request.getEndDate());

        boolean isAvailable = overlappingBookings.isEmpty();

        List<BookingResponse> conflictingBookings = overlappingBookings.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());

        return new AvailabilityResponse(isAvailable, conflictingBookings);
    }

    private BookingResponse toResponse(Booking booking) {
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