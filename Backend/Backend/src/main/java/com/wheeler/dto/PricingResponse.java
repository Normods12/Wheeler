package com.wheeler.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class PricingResponse {

    private Long vehicleId;
    private String registrationNumber;
    private BigDecimal hourlyRate;
    private BigDecimal dailyRate;
    private BigDecimal weeklyRate;

    public PricingResponse() {}

    public PricingResponse(Long vehicleId, String registrationNumber, BigDecimal hourlyRate, BigDecimal dailyRate, BigDecimal weeklyRate) {
        this.vehicleId = vehicleId;
        this.registrationNumber = registrationNumber;
        this.hourlyRate = hourlyRate;
        this.dailyRate = dailyRate;
        this.weeklyRate = weeklyRate;
    }
}