import { useState, useMemo } from "react";
import { checkAvailability, createBooking } from "../services/BookingService";

export function usePricing(pricing, startDate, endDate) {
  const [calculating, setCalculating] = useState(false);

  const calculate = useMemo(() => {
    if (!pricing || !startDate || !endDate) {
      return null;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const hours = Math.ceil((end - start) / (1000 * 60 * 60));

    if (hours <= 0) {
      return null;
    }

    let totalAmount;
    let rateType;

    if (hours < 24) {
      totalAmount = pricing.hourlyRate * hours;
      rateType = "hourly";
    } else if (hours < 168) {
      const days = Math.ceil(hours / 24);
      totalAmount = pricing.dailyRate * days;
      rateType = "daily";
    } else {
      const weeks = Math.ceil(hours / 168);
      totalAmount = pricing.weeklyRate * weeks;
      rateType = "weekly";
    }

    return {
      hours,
      days: Math.ceil(hours / 24),
      totalAmount: Math.round(totalAmount * 100) / 100,
      hourlyRate: pricing.hourlyRate,
      dailyRate: pricing.dailyRate,
      weeklyRate: pricing.weeklyRate,
      rateType,
      breakdown: `${rateType} rate (${rateType === "hourly" ? hours : rateType === "daily" ? Math.ceil(hours / 24) : Math.ceil(hours / 168)} ${rateType}(s))`
    };
  }, [pricing, startDate, endDate]);

  return { pricing: calculate, calculating };
}

export function useBooking(vehicleId) {
  const [availability, setAvailability] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const checkAvail = async (startDate, endDate) => {
    try {
      setLoading(true);
      const result = await checkAvailability(vehicleId, startDate, endDate);
      setAvailability(result);
      setError(null);
      return result;
    } catch (err) {
      setError(err.message || "Failed to check availability");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const book = async (bookingData) => {
    try {
      setLoading(true);
      const result = await createBooking(bookingData);
      setError(null);
      return result;
    } catch (err) {
      setError(err.message || "Failed to create booking");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { availability, loading, error, checkAvail, book };
}