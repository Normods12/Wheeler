package com.wheeler.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.wheeler.entity.MaintenanceRecord;

@Repository
public interface MaintenanceRecordRepository extends JpaRepository<MaintenanceRecord, Long> {

    List<MaintenanceRecord> findByVehicleId(Long vehicleId);

    List<MaintenanceRecord> findByVehicleIdAndIsCompletedFalse(Long vehicleId);
}