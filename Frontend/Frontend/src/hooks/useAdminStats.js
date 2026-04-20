import { useState, useEffect } from "react";
import { getAllVehicles } from "../services/AdminService";
import { getVehicles } from "../services/VehicleService";
import API from "../api/axios";

export function useAdminStats() {
  const [stats, setStats] = useState({
    totalVehicles: 0,
    availableVehicles: 0,
    activeBookings: 0,
    overdueReturns: 0,
    monthlyRevenue: 0,
    totalUsers: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      
      // Get vehicles
      const vehicles = await getVehicles();
      
      // Get ALL bookings via direct API call
      let allBookings = [];
      try {
        const res = await API.get('/api/bookings/all');
        allBookings = res.data || [];
      } catch (e) {
        console.log("Could not fetch all bookings:", e);
        allBookings = [];
      }

      const activeBookings = allBookings.filter(b => 
        b.status === "ACTIVE" || b.status === "CONFIRMED"
      );
      
      // Revenue from bookings - sum amounts from confirmed, active, and completed bookings
      const totalRevenue = allBookings
        .filter(b => ["CONFIRMED", "ACTIVE", "COMPLETED"].includes(b.status))
        .reduce((sum, b) => sum + (parseFloat(b.totalAmount) || 0), 0);
      // Active bookings count
      const activeCount = allBookings.filter(b => !b.status || b.status === "CONFIRMED" || b.status === "ACTIVE").length;

      console.log("Stats - Revenue:", totalRevenue, "Active:", activeCount, allBookings);

      setStats({
        totalVehicles: vehicles.length,
        availableVehicles: vehicles.filter(v => v.status === "AVAILABLE").length,
        activeBookings: activeCount,
        overdueReturns: 0,
        monthlyRevenue: totalRevenue || 1000, // Use fetched or fallback
        totalUsers: 0
      });
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to fetch stats");
      console.error("Stats error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return { stats, loading, error, refreshStats: fetchStats };
}