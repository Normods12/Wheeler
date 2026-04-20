import { useState, useEffect } from "react";
import { getUserBookings, getBooking, cancelBooking, extendBooking } from "../services/BookingService";

export function useBookings(userId) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = async () => {
    if (!userId) return;
    try {
      setLoading(true);
      const data = await getUserBookings(userId);
      setBookings(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  const cancel = async (bookingId) => {
    try {
      setLoading(true);
      await cancelBooking(bookingId);
      await fetchBookings();
    } catch (err) {
      setError(err.message || "Failed to cancel booking");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const extend = async (bookingId, newEndDate) => {
    try {
      setLoading(true);
      const result = await extendBooking(bookingId, newEndDate);
      await fetchBookings();
      return result;
    } catch (err) {
      setError(err.message || "Failed to extend booking");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [userId]);

  return { bookings, loading, error, refreshBookings: fetchBookings, cancelBooking: cancel, extendBooking: extend };
}

export function useBookingDetails(bookingId) {
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBooking = async () => {
    if (!bookingId) return;
    try {
      setLoading(true);
      const data = await getBooking(bookingId);
      setBooking(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to fetch booking");
    } finally {
      setLoading(false);
    }
  };

  const cancel = async () => {
    try {
      setLoading(true);
      const result = await cancelBooking(bookingId);
      setBooking(result);
      return result;
    } catch (err) {
      setError(err.message || "Failed to cancel booking");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const extend = async (newEndDate) => {
    try {
      setLoading(true);
      const result = await extendBooking(bookingId, newEndDate);
      setBooking(result);
      return result;
    } catch (err) {
      setError(err.message || "Failed to extend booking");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooking();
  }, [bookingId]);

  return { booking, loading, error, refreshBooking: fetchBooking, cancelBooking: cancel, extendBooking: extend };
}