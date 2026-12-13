import { API_BASE_URL } from "../config/api.js";
import axios from "axios";

const API_URL = `${API_BASE_URL}/applications`;

const getToken = () =>
  localStorage.getItem("hyrevibeToken") ||
  sessionStorage.getItem("hyrevibeToken");

const getAuthConfig = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

export const createApplication = async (applicationData) => {
  const response = await axios.post(
    API_URL,
    applicationData,
    getAuthConfig()
  );

  return response.data;
};

export const getApplications = async () => {
  const response = await axios.get(API_URL, getAuthConfig());

  return response.data;
};

export const updateApplication = async (applicationId, applicationData) => {
  const response = await axios.put(
    `${API_URL}/${applicationId}`,
    applicationData,
    getAuthConfig()
  );

  return response.data;
};

export const deleteApplication = async (applicationId) => {
  const response = await axios.delete(
    `${API_URL}/${applicationId}`,
    getAuthConfig()
  );

  return response.data;
};