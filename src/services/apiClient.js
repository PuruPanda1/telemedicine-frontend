import axios from "axios";

// Update this baseURL when backend is ready
const apiClient = axios.create({
  baseURL: "http://localhost:8080/api", // example, adjust later
  headers: {
    "Content-Type": "application/json",
  },
});

// TODO: attach JWT token from auth context or localStorage
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
