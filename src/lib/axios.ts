import axios from "axios";
import { mockHandler } from "./mock-server";

/**
 * Configured Axios instance.
 * All API requests go through the mock handler in development.
 */
export const api = axios.create({
  baseURL: "/api",
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercept all requests and route to mock handler
api.interceptors.request.use((config) => {
  const adapter = config.adapter;
  config.adapter = async (cfg) => {
    const response = await mockHandler(cfg);
    if (response) return response;
    // Fallback to default adapter if no mock matched
    if (typeof adapter === "function") return adapter(cfg);
    throw new Error(`No mock handler for ${cfg.method} ${cfg.url}`);
  };
  return config;
});

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      console.error("[API Error]", error.response?.status, error.message);
    }
    throw error instanceof Error ? error : new Error(String(error));
  },
);
