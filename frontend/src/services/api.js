import axios from "axios";

export const API_BASE_URL = "https://ayuroo-backend.onrender.com/api/v1";

export const API = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});