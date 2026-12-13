import { API_BASE_URL } from "../config/api.js";
import axios from "axios";

const API_URL = `${API_BASE_URL}/auth`;

const getToken = () =>
  localStorage.getItem("hyrevibeToken") ||
  sessionStorage.getItem("hyrevibeToken");

const getAuthConfig = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

export const getProfile = async () => {
  const response = await axios.get(
    `${API_URL}/me`,
    getAuthConfig()
  );

  return response.data;
};

export const updateProfile = async (profileData) => {
  const response = await axios.put(
    `${API_URL}/profile`,
    profileData,
    getAuthConfig()
  );

  return response.data;
};