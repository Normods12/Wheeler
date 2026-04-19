package com.wheeler.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.wheeler.entity.Booking;
import com.wheeler.entity.Booking.BookingStatus;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    @Query("SELECT b FROM Booking b WHERE b.vehicleId = :vehicleId AND b.status NOT IN ('COMPLETED', 'CANCELLED') " +
            "AND b.startDate < :endDate AND b.endDate > :startDate")
    List<Booking> findOverlappingBookings(@Param("vehicleId") Long vehicleId,
                                        @Param("startDate") LocalDateTime startDate,
                                        @Param("endDate") LocalDateTime endDate);

    List<Booking> findByUserId(Long userId);

    List<Booking> findByUserIdAndStatusNot(Long userId, BookingStatus status);

    List<Booking> findByVehicleId(Long vehicleId);

    List<Booking> findByVehicleIdAndStatus(Long vehicleId, BookingStatus status);
}