import { useState, useEffect } from "react";
import { getAllVehicles, deleteVehicle } from "../services/AdminService";
import { createVehicle, updateVehicle } from "../services/VehicleService";

export function useVehicleManagement() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const data = await getAllVehicles();
      setVehicles(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to fetch vehicles");
    } finally {
      setLoading(false);
    }
  };

  const create = async (vehicleData) => {
    try {
      setLoading(true);
      const result = await createVehicle(vehicleData);
      await fetchVehicles();
      return result;
    } catch (err) {
      setError(err.message || "Failed to create vehicle");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id, vehicleData) => {
    try {
      setLoading(true);
      const result = await updateVehicle(id, vehicleData);
      await fetchVehicles();
      return result;
    } catch (err) {
      setError(err.message || "Failed to update vehicle");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id) => {
    try {
      setLoading(true);
      await deleteVehicle(id);
      await fetchVehicles();
    } catch (err) {
      setError(err.message || "Failed to delete vehicle");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  return { vehicles, loading, error, refreshVehicles: fetchVehicles, createVehicle: create, updateVehicle: update, deleteVehicle: remove };
}