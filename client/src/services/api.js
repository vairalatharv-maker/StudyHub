import axios from "axios";

const API = axios.create({
  baseURL: "https://studyhub-54xd.onrender.com/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("studyhub_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("studyhub_token");
      localStorage.removeItem("studyhub_user");
    }

    return Promise.reject(error);
  }
);

export default API;

export const authAPI = {
  login: (data) => API.post("/auth/login", data),
  register: (data) => API.post("/auth/register", data),
  profile: () => API.get("/auth/profile"),
};

export const noteAPI = {
  getAll: () => API.get("/notes"),
  getById: (id) => API.get(`/notes/${id}`),
  search: (query) => API.get(`/notes/search/${query}`),
};

export const paymentAPI = {
  createOrder: (data) => API.post("/payment/create-order", data),
  verifyPayment: (data) => API.post("/payment/verify", data),
};