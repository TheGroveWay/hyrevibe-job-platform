import { API_BASE_URL } from "../config/api.js";
import axios from "axios";

const API_URL = `${API_BASE_URL}/cover-letters`;

const getToken = () =>
  localStorage.getItem("hyrevibeToken") ||
  sessionStorage.getItem("hyrevibeToken");

const getAuthConfig = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

export const createCoverLetter = async (coverLetterData) => {
  const response = await axios.post(
    API_URL,
    coverLetterData,
    getAuthConfig()
  );

  return response.data;
};

export const getCoverLetters = async () => {
  const response = await axios.get(API_URL, getAuthConfig());

  return response.data;
};

export const updateCoverLetter = async (
  coverLetterId,
  coverLetterData
) => {
  const response = await axios.put(
    `${API_URL}/${coverLetterId}`,
    coverLetterData,
    getAuthConfig()
  );

  return response.data;
};

export const deleteCoverLetter = async (coverLetterId) => {
  const response = await axios.delete(
    `${API_URL}/${coverLetterId}`,
    getAuthConfig()
  );

  return response.data;
};