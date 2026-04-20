import { useState, useEffect } from "react";
import { getLoyaltyPoints } from "../services/AdminService";

export function useLoyaltyPoints(userId) {
  const [loyalty, setLoyalty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLoyalty = async () => {
    if (!userId) return;
    try {
      setLoading(true);
      const data = await getLoyaltyPoints(userId);
      setLoyalty(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to fetch loyalty points");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoyalty();
  }, [userId]);

  const getTierInfo = () => {
    if (!loyalty) {
      return { tier: "BRONZE", discount: 0, nextTier: "SILVER", pointsToNext: 500 };
    }

    const tierInfo = {
      BRONZE: { discount: 5, nextTier: "SILVER", threshold: 500 },
      SILVER: { discount: 10, nextTier: "GOLD", threshold: 1000 },
      GOLD: { discount: 15, nextTier: null, threshold: null }
    };

    const info = tierInfo[loyalty.tier] || tierInfo.BRONZE;
    const pointsToNext = info.threshold ? info.threshold - loyalty.points : 0;

    return {
      tier: loyalty.tier,
      discount: info.discount,
      nextTier: info.nextTier,
      pointsToNext: pointsToNext > 0 ? pointsToNext : 0
    };
  };

  return { loyalty, loading, error, refreshLoyalty: fetchLoyalty, getTierInfo };
}