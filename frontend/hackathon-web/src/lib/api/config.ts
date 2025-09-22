// API Configuration - Environment-based configuration
export const API_CONFIG = {
  // Base URL for the API
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",

  // Request timeout in milliseconds
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || "30000"),

  // Enable API logging in development
  enableLogging: import.meta.env.DEV || false,

  // Retry configuration
  retry: {
    attempts: parseInt(import.meta.env.VITE_API_RETRY_ATTEMPTS || "3"),
    delay: parseInt(import.meta.env.VITE_API_RETRY_DELAY || "1000"),
  },

  // Endpoints
  endpoints: {
    health: "/api/v1/health",
    bmi: "/api/v1/bmi",
    suggest: "/api/v1/suggest",
    drugInteractions: "/api/v1/drug/interactions", // New endpoint for drug interactions
  },
} as const;

// Export individual values for convenience
export const { baseURL, timeout, enableLogging, retry, endpoints } = API_CONFIG;
