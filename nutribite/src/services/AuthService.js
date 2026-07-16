import axios from "axios";
const BASE_URL = "http://localhost:5000/api";
const AUTH_API = `${BASE_URL}/auth`;


const AuthService = {
  /**
   * Login for user or kitchen
   * param {Object} data - { email, password, role }
   */
  login: (data) => axios.post(`${AUTH_API}/login`, data),
  loginSuperAdmin: (data) => axios.post(`${AUTH_API}/login/superadmin`, data),

  /**
   * Register a new user with image
   * param {FormData} formData - includes: username, email, password, first_name, last_name, profile_image
   */
  registerUser: (formData) =>
    axios.post(`${AUTH_API}/register/user`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),

  /**
   * Register a new kitchen with logo and banner
   * param {FormData} formData - includes: username, email, password, kitchen_name, owner_name, location, description, logo, banner
   */
  registerKitchen: (formData) =>
    axios.post(`${AUTH_API}/register/kitchen`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),

  /**
   * Logout user or kitchen
   */
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  /**
   * Logout super admin
   */
  logoutSuperAdmin: () => {
    localStorage.removeItem("superAdminToken");
  },
};

export default AuthService;
