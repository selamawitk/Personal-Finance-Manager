import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL; // make sure this is set in .env

// Login API
export const loginApi = async (email, password) => {
  const res = await axios.post(`${API_URL}/api/auth/login`, { email, password });
  return res.data; // { user, token }
};

// Signup API
export const signupApi = async (userData) => {
  const res = await axios.post(`${API_URL}/api/auth/signup`, userData);
  return res.data; // { user, token }
};

// Get User Profile API
export const getUserProfile = async (token) => {
  const res = await axios.get(`${API_URL}/api/profile`, { // updated to /profile
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
