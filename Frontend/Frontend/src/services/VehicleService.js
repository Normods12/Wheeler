import API from "../api/axios";

export const getVehicles = async (category = null, status = null) => {
  try {
    const params = new URLSearchParams();
    if (category) params.append("category", category);
    if (status) params.append("status", status);
    
    const res = await API.get(`/api/vehicles?${params.toString()}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch vehicles";
  }
};

export const getVehicleById = async (id) => {
  try {
    const res = await API.get(`/api/vehicles/${id}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch vehicle";
  }
};

export const getVehiclePricing = async (id) => {
  try {
    const res = await API.get(`/api/vehicles/${id}/pricing`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch pricing";
  }
};

export const createVehicle = async (vehicleData) => {
  try {
    const res = await API.post("/api/vehicles", vehicleData);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to create vehicle";
  }
};

export const updateVehicle = async (id, vehicleData) => {
  try {
    const res = await API.put(`/api/vehicles/${id}`, vehicleData);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to update vehicle";
  }
};

export const deleteVehicle = async (id) => {
  try {
    await API.delete(`/api/vehicles/${id}`);
  } catch (error) {
    throw error.response?.data || "Failed to delete vehicle";
  }
};