package com.wheeler.service;

import com.wheeler.entity.LoyaltyPoints;
import com.wheeler.entity.LoyaltyPoints.LoyaltyTier;
import com.wheeler.repository.LoyaltyPointsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class LoyaltyService {

    @Autowired
    private LoyaltyPointsRepository loyaltyPointsRepository;

    private static final int POINTS_PER_100_RUPEES = 1;
    private static final int BRONZE_MAX = 500;
    private static final int SILVER_MAX = 1000;

    public LoyaltyPoints calculatePoints(Long userId, BigDecimal bookingAmount) {
        LoyaltyPoints loyalty = loyaltyPointsRepository.findByUserId(userId)
                .orElse(new LoyaltyPoints());

        loyalty.setUserId(userId);

        int pointsEarned = (int) (bookingAmount.doubleValue() / 100) * POINTS_PER_100_RUPEES;
        int newPoints = loyalty.getPoints() + pointsEarned;

        loyalty.setPoints(newPoints);
        loyalty.setTier(calculateTier(newPoints));

        return loyaltyPointsRepository.save(loyalty);
    }

    public int getDiscountPercentage(Long userId) {
        LoyaltyPoints loyalty = loyaltyPointsRepository.findByUserId(userId).orElse(null);

        if (loyalty == null) {
            return 0;
        }

        LoyaltyTier tier = loyalty.getTier();
        int points = loyalty.getPoints();

        if (tier == LoyaltyTier.GOLD) {
            return 15;
        } else if (tier == LoyaltyTier.SILVER) {
            return 10;
        } else if (tier == LoyaltyTier.BRONZE && points <= BRONZE_MAX) {
            return 5;
        }

        return 0;
    }

    public LoyaltyPoints getUserLoyaltyPoints(Long userId) {
        return loyaltyPointsRepository.findByUserId(userId).orElse(null);
    }

    private LoyaltyTier calculateTier(int points) {
        if (points > SILVER_MAX) {
            return LoyaltyTier.GOLD;
        } else if (points > BRONZE_MAX) {
            return LoyaltyTier.SILVER;
        }
        return LoyaltyTier.BRONZE;
    }
}