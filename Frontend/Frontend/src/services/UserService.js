import API from "../api/axios";

export const registerUser = async (userData) => {
  try {
    const res = await API.post("/api/auth/register", userData);
    return res.data;
  } catch (error) {
    throw error.response?.data?.message || "Registration failed";
  }
};

export const loginUser = async (credentials) => {
  try {
    const res = await API.post("/api/auth/login", credentials);
    const data = res.data;

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("refreshToken", data.refreshToken);
      localStorage.setItem("user", JSON.stringify({
        email: data.email,
        firstName: data.firstName,
        role: data.role,
        userId: data.userId
      }));
    }

    return data.token;
  } catch (error) {
    throw error.response?.data?.message || "Login failed";
  }
};

export const getProfile = async () => {
  try {
    const res = await API.get("/api/users/profile");
    return res.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch profile";
  }
};

export const updateProfile = async (userData) => {
  try {
    const res = await API.put("/api/users/profile", userData);
    return res.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to update profile";
  }
};

export const uploadDocument = async (documentType, file, onProgress) => {
  try {
    const formData = new FormData();
    formData.append("documentType", documentType);
    formData.append("file", file);

    const res = await API.post("/api/users/upload-document", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: onProgress
    });
    return res.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to upload document";
  }
};

export const getDocuments = async () => {
  try {
    const res = await API.get("/api/users/documents");
    return res.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch documents";
  }
};
