import axios from "axios";

export const API_BASE_URL = "https://backend-lemon-chi-46.vercel.app/api/v1";

export const API = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});