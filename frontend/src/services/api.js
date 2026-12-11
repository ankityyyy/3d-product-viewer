
import axios from "axios";

const api = axios.create({
  baseURL: "https://threed-product-viewer-dazm.onrender.com" || "http://localhost:2000",
  withCredentials: true,
});

// AUTH APIs
export const signupUser = async (payload) => {
  const { data } = await api.post("/user/v1/register", payload);
  return data;
};

export const loginUser = async (payload) => {
  const { data } = await api.post("/user/v1/login", payload);
  return data;
};

export const logoutUser = async () => {
  const { data } = await api.post("/user/v1/logout");
  return data;
};

export const getCurrentUser = async () => {
  const { data } = await api.get("/user/v1/me");
  return data;
};

// 3D MODEL UPLOAD API
export const uploadModel = async (file) => {
  const formData = new FormData();
  formData.append("model", file);

  const { data } = await api.post("/api/models/upload", formData);
  return data;
};

// VIEWER SETTINGS APIs
export const saveViewerSettings = async (payload) => {
  const { data } = await api.post("/api/settings", payload);
  return data;
};

export const getViewerSettings = async () => {
  const { data } = await api.get("/api/settings");
  return data;
};

export default api;
