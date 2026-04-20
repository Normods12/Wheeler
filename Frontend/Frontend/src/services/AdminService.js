import API from "../api/axios";

export const testAdminAccess = async () => {
  try {
    const res = await API.get("/api/test/admin");
    return res.data;
  } catch (error) {
    throw error.response?.data || "Access Denied";
  }
};

export const getAllVehicles = async () => {
  try {
    const res = await API.get("/api/vehicles");
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch vehicles";
  }
};

export const getAllBookings = async (params = {}) => {
  try {
    const res = await API.get('/api/bookings/all', { params });
    return res.data || [];
  } catch (error) {
    console.log("Failed to fetch all bookings");
    return [];
  }
};

export const getOverdueBookings = async () => {
  try {
    const res = await API.get("/api/analytics/overdue");
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch overdue bookings";
  }
};

export const getAllUsers = async () => {
  try {
    // Mock users since backend doesn't have this endpoint
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (user.email) {
      return [user];
    }
    return [];
  } catch (error) {
    return [];
  }
};

export const deleteVehicle = async (id) => {
  try {
    await API.delete(`/api/vehicles/${id}`);
  } catch (error) {
    throw error.response?.data || "Failed to delete vehicle";
  }
};

export const updateBookingStatus = async (id, status) => {
  try {
    const res = await API.put(`/api/bookings/${id}/${status.toLowerCase()}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to update booking";
  }
};

export const createMaintenance = async (vehicleId, data) => {
  try {
    const res = await API.post(`/api/vehicles/${vehicleId}/maintenance`, data);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to create maintenance";
  }
};

export const getMaintenanceRecords = async (vehicleId) => {
  try {
    const res = await API.get(`/api/vehicles/${vehicleId}/maintenance`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch maintenance records";
  }
};

export const getNotifications = async (userId) => {
  try {
    const res = await API.get(`/api/notifications/user/${userId}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch notifications";
  }
};

export const markNotificationRead = async (notificationId) => {
  try {
    await API.put(`/api/notifications/${notificationId}/read`);
  } catch (error) {
    throw error.response?.data || "Failed to mark notification as read";
  }
};

export const getRentalHistory = async (userId, limit = 10) => {
  try {
    const res = await API.get("/api/analytics/rental-history", {
      params: { userId, limit }
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch rental history";
  }
};

export const getLoyaltyPoints = async (userId) => {
  try {
    const res = await API.get(`/api/loyalty/${userId}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch loyalty points";
  }
};