const TOKEN_KEY = "studyhub_token";
const USER_KEY = "studyhub_user";
const THEME_KEY = "studyhub_theme";

export const storage = {
  // Token
  setToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
  },

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  removeToken() {
    localStorage.removeItem(TOKEN_KEY);
  },

  // User
  setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  getUser() {
    const user = localStorage.getItem(USER_KEY);

    if (!user) return null;

    return JSON.parse(user);
  },

  removeUser() {
    localStorage.removeItem(USER_KEY);
  },

  // Theme
  setTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  },

  getTheme() {
    return localStorage.getItem(THEME_KEY) || "dark";
  },

  // Logout
  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  // Clear
  clear() {
    localStorage.clear();
  },
};

export default storage;