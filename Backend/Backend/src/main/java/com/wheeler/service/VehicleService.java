package com.wheeler.service;

import com.wheeler.dto.VehicleRequest;
import com.wheeler.dto.VehicleResponse;
import com.wheeler.entity.Vehicle;
import com.wheeler.entity.Vehicle.VehicleStatus;
import com.wheeler.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;

    public VehicleResponse createVehicle(VehicleRequest request) {
        if (vehicleRepository.existsByRegistrationNumber(request.getRegistrationNumber())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Registration number already exists");
        }

        Vehicle vehicle = new Vehicle();
        vehicle.setRegistrationNumber(request.getRegistrationNumber());
        vehicle.setCategory(request.getCategory());
        vehicle.setBrand(request.getBrand());
        vehicle.setModel(request.getModel());
        vehicle.setYear(request.getYear());
        vehicle.setStatus(request.getStatus() != null ? request.getStatus() : VehicleStatus.AVAILABLE);
        vehicle.setLocation(request.getLocation());
        vehicle.setDescription(request.getDescription());
        vehicle.setImageUrl(request.getImageUrl());

        vehicle = vehicleRepository.save(vehicle);
        return toResponse(vehicle);
    }

    public VehicleResponse updateVehicle(Long id, VehicleRequest request) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Vehicle not found"));

        if (!vehicle.getRegistrationNumber().equals(request.getRegistrationNumber())
                && vehicleRepository.existsByRegistrationNumber(request.getRegistrationNumber())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Registration number already exists");
        }

        vehicle.setRegistrationNumber(request.getRegistrationNumber());
        vehicle.setCategory(request.getCategory());
        vehicle.setBrand(request.getBrand());
        vehicle.setModel(request.getModel());
        vehicle.setYear(request.getYear());
        if (request.getStatus() != null) {
            vehicle.setStatus(request.getStatus());
        }
        vehicle.setLocation(request.getLocation());
        vehicle.setDescription(request.getDescription());
        vehicle.setImageUrl(request.getImageUrl());

        vehicle = vehicleRepository.save(vehicle);
        return toResponse(vehicle);
    }

    public void deleteVehicle(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Vehicle not found"));

        vehicle.setIsDeleted(true);
        vehicleRepository.save(vehicle);
    }

    public VehicleResponse getVehicle(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Vehicle not found"));
        return toResponse(vehicle);
    }

    public List<VehicleResponse> getAllVehicles() {
        return vehicleRepository.findByIsDeletedFalse().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<VehicleResponse> searchVehicles(Vehicle.VehicleCategory category, VehicleStatus status) {
        List<Vehicle> vehicles;

        if (category != null && status != null) {
            vehicles = vehicleRepository.findAvailableVehicles(category, status);
        } else if (category != null) {
            vehicles = vehicleRepository.findByIsDeletedFalseAndCategory(category);
        } else if (status != null) {
            vehicles = vehicleRepository.findByIsDeletedFalseAndStatus(status);
        } else {
            vehicles = vehicleRepository.findByIsDeletedFalse();
        }

        return vehicles.stream().map(this::toResponse).collect(Collectors.toList());
    }

    private VehicleResponse toResponse(Vehicle vehicle) {
        VehicleResponse response = new VehicleResponse();
        response.setId(vehicle.getId());
        response.setRegistrationNumber(vehicle.getRegistrationNumber());
        response.setCategory(vehicle.getCategory());
        response.setBrand(vehicle.getBrand());
        response.setModel(vehicle.getModel());
        response.setYear(vehicle.getYear());
        response.setStatus(vehicle.getStatus());
        response.setLocation(vehicle.getLocation());
        response.setDescription(vehicle.getDescription());
        response.setImageUrl(vehicle.getImageUrl());
        return response;
    }
}