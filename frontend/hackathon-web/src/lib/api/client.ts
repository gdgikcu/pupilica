// Base API Client - Axios configuration and common functionality
import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from "axios";
import { ApiResponse, ApiError, ApiConfig, ApiErrorResponse } from "./types";
import { API_CONFIG } from "./config";

// Default configuration
const DEFAULT_CONFIG: ApiConfig = {
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    "Content-Type": "application/json",
  },
};

// Base API Client Class
export class BaseApiClient {
  private axiosInstance: AxiosInstance;

  constructor(config: ApiConfig = {}) {
    const finalConfig = { ...DEFAULT_CONFIG, ...config };

    this.axiosInstance = axios.create({
      baseURL: finalConfig.baseURL,
      timeout: finalConfig.timeout,
      headers: finalConfig.headers,
    });

    this.setupInterceptors();
  }

  // Setup request and response interceptors
  private setupInterceptors(): void {
    // Request interceptor
    this.axiosInstance.interceptors.request.use(
      (config) => {
        // Add authentication token if available
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Log request in development
        if (API_CONFIG.enableLogging) {
          console.log(
            `🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`
          );
        }

        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse) => {
        // Log response in development
        if (API_CONFIG.enableLogging) {
          console.log(
            `✅ API Response: ${response.status} ${response.config.url}`
          );
        }
        return response;
      },
      (error: AxiosError) => {
        return Promise.reject(this.handleError(error));
      }
    );
  }

  // Handle API errors
  private handleError(error: AxiosError): ApiError {
    if (error.response) {
      // Server responded with error status
      const errorData = error.response.data as ApiErrorResponse;
      const message = errorData.detail || error.message || "An error occurred";

      console.error(`❌ API Error: ${error.response.status} - ${message}`);

      return new ApiError(message, error.response.status, errorData);
    } else if (error.request) {
      // Network error
      console.error("❌ Network Error:", error.message);
      return new ApiError("Network error - please check your connection", 0);
    } else {
      // Request setup error
      console.error("❌ Request Error:", error.message);
      return new ApiError(error.message || "Request failed", 0);
    }
  }

  // Get authentication token (can be implemented later)
  private getAuthToken(): string | null {
    // TODO: Implement token retrieval from localStorage/sessionStorage
    return null;
  }

  // Generic GET request
  protected async get<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.axiosInstance.get<T>(url, config);
    return {
      data: response.data,
      status: response.status,
    };
  }

  // Generic POST request
  protected async post<T, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.axiosInstance.post<T>(url, data, config);
    return {
      data: response.data,
      status: response.status,
    };
  }

  // Generic PUT request
  protected async put<T, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.axiosInstance.put<T>(url, data, config);
    return {
      data: response.data,
      status: response.status,
    };
  }

  // Generic DELETE request
  protected async delete<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.axiosInstance.delete<T>(url, config);
    return {
      data: response.data,
      status: response.status,
    };
  }

  // Update base URL
  public setBaseURL(baseURL: string): void {
    this.axiosInstance.defaults.baseURL = baseURL;
  }

  // Update timeout
  public setTimeout(timeout: number): void {
    this.axiosInstance.defaults.timeout = timeout;
  }
}
