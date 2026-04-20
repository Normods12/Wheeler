import { useState, useEffect } from "react";
import { getVehicleById, getVehiclePricing } from "../services/VehicleService";

export function useVehicleDetails(vehicleId) {
  const [vehicle, setVehicle] = useState(null);
  const [pricing, setPricing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!vehicleId) return;

    const fetchVehicle = async () => {
      try {
        setLoading(true);
        const [vehicleData, pricingData] = await Promise.all([
          getVehicleById(vehicleId),
          getVehiclePricing(vehicleId).catch(() => null)
        ]);
        setVehicle(vehicleData);
        setPricing(pricingData);
        setError(null);
      } catch (err) {
        setError(err.message || "Failed to load vehicle");
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [vehicleId]);

  return { vehicle, pricing, loading, error };
}