package com.wheeler.controller;

import com.wheeler.dto.MaintenanceRequest;
import com.wheeler.dto.PricingResponse;
import com.wheeler.dto.VehicleRequest;
import com.wheeler.dto.VehicleResponse;
import com.wheeler.entity.MaintenanceRecord;
import com.wheeler.entity.Vehicle;
import com.wheeler.entity.Vehicle.VehicleStatus;
import com.wheeler.service.MaintenanceService;
import com.wheeler.service.PricingService;
import com.wheeler.service.VehicleService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {

    @Autowired
    private VehicleService vehicleService;

    @Autowired
    private PricingService pricingService;

    @Autowired
    private MaintenanceService maintenanceService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<VehicleResponse> createVehicle(@Valid @RequestBody VehicleRequest request) {
        VehicleResponse response = vehicleService.createVehicle(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<VehicleResponse> updateVehicle(@PathVariable Long id, @Valid @RequestBody VehicleRequest request) {
        VehicleResponse response = vehicleService.updateVehicle(id, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<Void> deleteVehicle(@PathVariable Long id) {
        vehicleService.deleteVehicle(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<VehicleResponse> getVehicle(@PathVariable Long id) {
        VehicleResponse response = vehicleService.getVehicle(id);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<VehicleResponse>> getAllVehicles(
            @RequestParam(required = false) Vehicle.VehicleCategory category,
            @RequestParam(required = false) VehicleStatus status) {
        List<VehicleResponse> vehicles = vehicleService.searchVehicles(category, status);
        return ResponseEntity.ok(vehicles);
    }

    @PostMapping("/{id}/pricing")
    @PreAuthorize("hasAnyRole('ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<PricingResponse> setPricing(@PathVariable Long id, @Valid @RequestBody VehicleRequest request) {
        PricingResponse response = pricingService.setPricing(id, request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/pricing")
    public ResponseEntity<PricingResponse> getPricing(@PathVariable Long id) {
        PricingResponse response = pricingService.getPricing(id);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/maintenance")
    @PreAuthorize("hasAnyRole('ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<MaintenanceRecord> createMaintenanceRecord(
            @PathVariable Long id, @Valid @RequestBody MaintenanceRequest request) {
        MaintenanceRecord record = maintenanceService.createMaintenanceRecord(id, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(record);
    }

    @GetMapping("/{id}/maintenance")
    public ResponseEntity<List<MaintenanceRecord>> getMaintenanceRecords(@PathVariable Long id) {
        List<MaintenanceRecord> records = maintenanceService.getMaintenanceRecords(id);
        return ResponseEntity.ok(records);
    }

    @PutMapping("/{id}/maintenance/{recordId}/complete")
    @PreAuthorize("hasAnyRole('ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<MaintenanceRecord> completeMaintenance(
            @PathVariable Long id, @PathVariable Long recordId) {
        MaintenanceRecord record = maintenanceService.completeMaintenance(recordId);
        return ResponseEntity.ok(record);
    }
}