// Health API Service - Specific endpoints for health-related functionality
import { BaseApiClient } from "./client";
import { API_CONFIG } from "./config";
import {
  ApiResponse,
  HealthCheckResponse,
  SuggestRequest,
  BmiResponse,
  SuggestionResponse,
  DrugInteractionsResponse,
} from "./types";

// Health API Service Class
export class HealthApiService extends BaseApiClient {
  /**
   * Health check endpoint
   * GET /api/v1/health
   * @returns Promise<ApiResponse<HealthCheckResponse>>
   */
  async healthCheck(): Promise<ApiResponse<HealthCheckResponse>> {
    return this.get<HealthCheckResponse>(API_CONFIG.endpoints.health);
  }

  /**
   * Calculate BMI endpoint
   * POST /api/v1/bmi
   * @param data - SuggestRequest data (contains age, gender, height, weight, etc.)
   * @returns Promise<ApiResponse<BmiResponse>>
   */
  async calculateBMI(data: SuggestRequest): Promise<ApiResponse<BmiResponse>> {
    return this.post<BmiResponse, SuggestRequest>(
      API_CONFIG.endpoints.bmi,
      data
    );
  }

  /**
   * Get health suggestion endpoint
   * POST /api/v1/suggest
   * @param data - SuggestRequest data with symptoms, drugs, etc.
   * @returns Promise<ApiResponse<SuggestionResponse>>
   */
  async getSuggestion(
    data: SuggestRequest
  ): Promise<ApiResponse<SuggestionResponse>> {
    return this.post<SuggestionResponse, SuggestRequest>(
      API_CONFIG.endpoints.suggest,
      data
    );
  }

  /**
   * Get drug interactions endpoint
   * GET /api/v1/drug/interactions/{drug_name}
   * @param drugName - Name of the drug to check interactions for
   * @returns Promise<ApiResponse<DrugInteractionsResponse>>
   */
  async getDrugInteractions(
    drugName: string
  ): Promise<ApiResponse<DrugInteractionsResponse>> {
    const encodedDrugName = encodeURIComponent(drugName);
    return this.get<DrugInteractionsResponse>(
      `${API_CONFIG.endpoints.drugInteractions}/${encodedDrugName}`
    );
  }
}

// Create and export a singleton instance
export const healthApiService = new HealthApiService();

// Export the class for custom instances if needed
export default HealthApiService;
