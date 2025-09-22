// React Query Hooks - Custom hooks for API integration with React Query
import {
  useQuery,
  useMutation,
  UseQueryOptions,
  UseMutationOptions,
} from "@tanstack/react-query";
import { healthApiService } from "./health";
import type {
  HealthCheckResponse,
  SuggestRequest,
  BmiResponse,
  SuggestionResponse,
  DrugInteractionsResponse,
  ApiResponse,
  ApiError,
} from "./types";

// Query Keys
export const QUERY_KEYS = {
  HEALTH_CHECK: ["health", "check"] as const,
  BMI: ["health", "bmi"] as const,
  SUGGESTION: ["health", "suggestion"] as const,
  DRUG_INTERACTIONS: ["health", "drug-interactions"] as const,
} as const;

/**
 * Hook for health check query
 */
export function useHealthCheck(
  options?: Omit<
    UseQueryOptions<ApiResponse<HealthCheckResponse>, ApiError>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery({
    queryKey: QUERY_KEYS.HEALTH_CHECK,
    queryFn: () => healthApiService.healthCheck(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
    ...options,
  });
}

/**
 * Hook for BMI calculation mutation
 */
export function useBMICalculation(
  options?: Omit<
    UseMutationOptions<ApiResponse<BmiResponse>, ApiError, SuggestRequest>,
    "mutationFn"
  >
) {
  return useMutation({
    mutationFn: (data: SuggestRequest) => healthApiService.calculateBMI(data),
    ...options,
  });
}

/**
 * Hook for health suggestion mutation
 */
export function useHealthSuggestion(
  options?: Omit<
    UseMutationOptions<
      ApiResponse<SuggestionResponse>,
      ApiError,
      SuggestRequest
    >,
    "mutationFn"
  >
) {
  return useMutation({
    mutationFn: (data: SuggestRequest) => healthApiService.getSuggestion(data),
    ...options,
  });
}

/**
 * Combined hook for BMI and suggestion
 * Calculates BMI first, then gets suggestion
 */
export function useBMIAndSuggestion() {
  const bmiMutation = useBMICalculation();
  const suggestionMutation = useHealthSuggestion();

  const calculateBMIAndGetSuggestion = async (data: SuggestRequest) => {
    // First calculate BMI
    const bmiResult = await bmiMutation.mutateAsync(data);

    // Then get suggestion
    const suggestionResult = await suggestionMutation.mutateAsync(data);

    return {
      bmi: bmiResult.data,
      suggestion: suggestionResult.data,
    };
  };

  return {
    calculateBMIAndGetSuggestion,
    isLoading: bmiMutation.isPending || suggestionMutation.isPending,
    error: bmiMutation.error || suggestionMutation.error,
    reset: () => {
      bmiMutation.reset();
      suggestionMutation.reset();
    },
  };
}

/**
 * Hook for drug interactions query
 */
export function useDrugInteractions(
  drugName: string,
  options?: Omit<
    UseQueryOptions<ApiResponse<DrugInteractionsResponse>, ApiError>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery({
    queryKey: [...QUERY_KEYS.DRUG_INTERACTIONS, drugName],
    queryFn: () => healthApiService.getDrugInteractions(drugName),
    enabled: !!drugName && drugName.length > 0, // Only run if drugName is provided
    staleTime: 10 * 60 * 1000, // 10 minutes
    retry: 2,
    ...options,
  });
}
