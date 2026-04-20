import API from "../api/axios";

export const checkAvailability = async (vehicleId, startDate, endDate) => {
  try {
    const res = await API.post("/api/bookings/check-availability", {
      vehicleId,
      startDate,
      endDate
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to check availability";
  }
};

export const createBooking = async (bookingData) => {
  try {
    console.log("Creating booking with data:", bookingData);
    const token = localStorage.getItem("token");
    console.log("Token exists:", !!token);
    const res = await API.post("/api/bookings", bookingData);
    console.log("Booking created:", res.data);
    return res.data;
  } catch (error) {
    console.log("Booking error:", error.response?.data);
    throw error.response?.data || "Failed to create booking";
  }
};

export const getBooking = async (bookingId) => {
  try {
    const res = await API.get(`/api/bookings/${bookingId}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch booking";
  }
};

export const getUserBookings = async (userId) => {
  try {
    console.log("Fetching bookings for userId:", userId);
    const res = await API.get(`/api/bookings/user/${userId}`);
    console.log("Bookings fetched:", res.data);
    return res.data;
  } catch (error) {
    console.log("Get bookings error:", error.response?.data);
    throw error.response?.data || "Failed to fetch bookings";
  }
};

export const cancelBooking = async (bookingId) => {
  try {
    const res = await API.put(`/api/bookings/${bookingId}/cancel`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to cancel booking";
  }
};

export const confirmBooking = async (bookingId) => {
  try {
    const res = await API.put(`/api/bookings/${bookingId}/confirm`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to confirm booking";
  }
};

export const extendBooking = async (bookingId, newEndDate) => {
  try {
    const res = await API.put(`/api/bookings/${bookingId}/extend`, { newEndDate });
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to extend booking";
  }
};