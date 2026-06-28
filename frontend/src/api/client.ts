import axios from "axios";

// Base URL backend Spring Boot. Ubah lewat file .env jika diperlukan
// (VITE_API_BASE_URL), default mengarah ke localhost:8080.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor sederhana untuk menangkap error dari backend
// (GlobalExceptionHandler mengembalikan { timestamp, status, message, errors? }).
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ?? error.message ?? "Terjadi kesalahan tak terduga";
    return Promise.reject(new Error(message));
  }
);
