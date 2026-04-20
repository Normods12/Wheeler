import { useState, useEffect } from "react";
import { getVehicles } from "../services/VehicleService";

export function useVehicles(filters = {}) {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const fetchVehicles = async () => {
      try {
        setLoading(true);
        const data = await getVehicles(filters.category, filters.status);
        if (mounted) {
          setVehicles(data);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || "Failed to load vehicles");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchVehicles();

    return () => { mounted = false; };
  }, [filters.category, filters.status]);

  return { vehicles, loading, error, setVehicles };
}