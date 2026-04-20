package com.wheeler.service;

import com.wheeler.dto.PricingResponse;
import com.wheeler.dto.VehicleRequest;
import com.wheeler.entity.PricingRule;
import com.wheeler.entity.Vehicle;
import com.wheeler.repository.PricingRuleRepository;
import com.wheeler.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class PricingService {

    @Autowired
    private PricingRuleRepository pricingRuleRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    public PricingResponse setPricing(Long vehicleId, VehicleRequest request) {
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Vehicle not found"));

        PricingRule pricingRule = pricingRuleRepository.findByVehicleId(vehicleId)
                .orElse(new PricingRule());

        pricingRule.setVehicleId(vehicleId);
        pricingRule.setHourlyRate(request.getHourlyRate());
        pricingRule.setDailyRate(request.getDailyRate());
        pricingRule.setWeeklyRate(request.getWeeklyRate());

        pricingRule = pricingRuleRepository.save(pricingRule);

        return new PricingResponse(
                vehicleId,
                vehicle.getRegistrationNumber(),
                pricingRule.getHourlyRate(),
                pricingRule.getDailyRate(),
                pricingRule.getWeeklyRate());
    }

    public PricingResponse getPricing(Long vehicleId) {
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Vehicle not found"));

        PricingRule pricingRule = pricingRuleRepository.findByVehicleId(vehicleId).orElse(null);
        
        // Default rates if pricing not set
        BigDecimal hourlyRate = pricingRule != null ? pricingRule.getHourlyRate() : new BigDecimal("50");
        BigDecimal dailyRate = pricingRule != null ? pricingRule.getDailyRate() : new BigDecimal("300");
        BigDecimal weeklyRate = pricingRule != null ? pricingRule.getWeeklyRate() : new BigDecimal("1500");

        return new PricingResponse(
                vehicleId,
                vehicle.getRegistrationNumber(),
                hourlyRate,
                dailyRate,
                weeklyRate);
    }

    public BigDecimal calculatePrice(Long vehicleId, int hours) {
        PricingRule pricing = pricingRuleRepository.findByVehicleId(vehicleId).orElse(null);
        
        // Default rates if pricing not set
        BigDecimal hourlyRate = pricing != null ? pricing.getHourlyRate() : new BigDecimal("50");
        BigDecimal dailyRate = pricing != null ? pricing.getDailyRate() : new BigDecimal("300");
        BigDecimal weeklyRate = pricing != null ? pricing.getWeeklyRate() : new BigDecimal("1500");

        if (hours <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Hours must be positive");
        }

        if (hours < 24) {
            return hourlyRate.multiply(BigDecimal.valueOf(hours)).setScale(2, RoundingMode.HALF_UP);
        } else if (hours < 168) {
            int days = hours / 24;
            return dailyRate.multiply(BigDecimal.valueOf(days)).setScale(2, RoundingMode.HALF_UP);
        } else {
            int weeks = hours / 168;
            return weeklyRate.multiply(BigDecimal.valueOf(weeks)).setScale(2, RoundingMode.HALF_UP);
        }
    }
}