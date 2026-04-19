package com.wheeler.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.wheeler.entity.Vehicle;
import com.wheeler.entity.Vehicle.VehicleCategory;
import com.wheeler.entity.Vehicle.VehicleStatus;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {

    List<Vehicle> findByIsDeletedFalse();

    List<Vehicle> findByIsDeletedFalseAndCategory(VehicleCategory category);

    List<Vehicle> findByIsDeletedFalseAndStatus(VehicleStatus status);

    @Query("SELECT v FROM Vehicle v WHERE v.isDeleted = false AND v.category = :category AND v.status = :status")
    List<Vehicle> findAvailableVehicles(@Param("category") VehicleCategory category,
                                        @Param("status") VehicleStatus status);

    boolean existsByRegistrationNumber(String registrationNumber);
}