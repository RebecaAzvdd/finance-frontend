import axios from "axios";

//const BASE_URL = "http://localhost:3001"; // Ajuste conforme porta do backend

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, 
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};