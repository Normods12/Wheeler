package com.wheeler.service;

import com.wheeler.dto.MaintenanceRequest;
import com.wheeler.entity.MaintenanceRecord;
import com.wheeler.entity.Vehicle;
import com.wheeler.entity.Vehicle.VehicleStatus;
import com.wheeler.repository.MaintenanceRecordRepository;
import com.wheeler.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

@Service
public class MaintenanceService {

    @Autowired
    private MaintenanceRecordRepository maintenanceRecordRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    public MaintenanceRecord createMaintenanceRecord(Long vehicleId, MaintenanceRequest request) {
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Vehicle not found"));

        MaintenanceRecord record = new MaintenanceRecord();
        record.setVehicleId(vehicleId);
        record.setScheduledDate(request.getScheduledDate());
        record.setType(request.getType());
        record.setNotes(request.getNotes());
        record.setIsCompleted(false);

        vehicle.setStatus(VehicleStatus.MAINTENANCE);
        vehicleRepository.save(vehicle);

        return maintenanceRecordRepository.save(record);
    }

    public List<MaintenanceRecord> getMaintenanceRecords(Long vehicleId) {
        return maintenanceRecordRepository.findByVehicleId(vehicleId);
    }

    public MaintenanceRecord completeMaintenance(Long recordId) {
        MaintenanceRecord record = maintenanceRecordRepository.findById(recordId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Maintenance record not found"));

        record.setCompletedDate(LocalDate.now());
        record.setIsCompleted(true);
        record = maintenanceRecordRepository.save(record);

        Vehicle vehicle = vehicleRepository.findById(record.getVehicleId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Vehicle not found"));

        vehicle.setStatus(VehicleStatus.AVAILABLE);
        vehicleRepository.save(vehicle);

        return record;
    }
}