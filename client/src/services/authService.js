import API from "./api";

const authService = {
  register: async (userData) => {
    const response = await API.post("/auth/register", userData);

    if (response.data.token) {
      localStorage.setItem(
        "studyhub_token",
        response.data.token
      );

      localStorage.setItem(
        "studyhub_user",
        JSON.stringify(response.data.user)
      );
    }

    return response.data;
  },

  login: async (userData) => {
    const response = await API.post("/auth/login", userData);

    if (response.data.token) {
      localStorage.setItem(
        "studyhub_token",
        response.data.token
      );

      localStorage.setItem(
        "studyhub_user",
        JSON.stringify(response.data.user)
      );
    }

    return response.data;
  },

  logout: () => {
    localStorage.removeItem("studyhub_token");
    localStorage.removeItem("studyhub_user");
  },

  getProfile: async () => {
    const response = await API.get("/auth/profile");
    return response.data;
  },

  updateProfile: async (userData) => {
    const response = await API.put(
      "/auth/profile",
      userData
    );

    return response.data;
  },

  getCurrentUser: () => {
    const user = localStorage.getItem("studyhub_user");

    return user ? JSON.parse(user) : null;
  },

  getToken: () => {
    return localStorage.getItem("studyhub_token");
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("studyhub_token");
  },
};

export default authService;