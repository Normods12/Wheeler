package com.wheeler.controller;

import com.wheeler.entity.LoyaltyPoints;
import com.wheeler.service.LoyaltyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/loyalty")
public class LoyaltyController {

    @Autowired
    private LoyaltyService loyaltyService;

    @GetMapping("/{userId}")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'ADMIN', 'FLEET_MANAGER')")
    public ResponseEntity<LoyaltyPoints> getLoyaltyPoints(@PathVariable Long userId) {
        LoyaltyPoints loyaltyPoints = loyaltyService.getUserLoyaltyPoints(userId);
        if (loyaltyPoints == null) {
            LoyaltyPoints defaultPoints = new LoyaltyPoints();
            defaultPoints.setUserId(userId);
            defaultPoints.setPoints(0);
            defaultPoints.setTier(com.wheeler.entity.LoyaltyPoints.LoyaltyTier.BRONZE);
            return ResponseEntity.ok(defaultPoints);
        }
        return ResponseEntity.ok(loyaltyPoints);
    }
}
