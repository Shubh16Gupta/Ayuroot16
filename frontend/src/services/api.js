import axios from "axios";

const getAPIBaseURL = () => {
  if (process.env.NODE_ENV === "production") {
    return "/api/v1";
  }
  return "http://localhost:4000/api/v1"; // ✅ correct port
};

export const API_BASE_URL = getAPIBaseURL();

export const API = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});