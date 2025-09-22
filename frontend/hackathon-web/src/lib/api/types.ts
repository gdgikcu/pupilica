// API Types - Request/Response interfaces for backend communication

// Base API Response
export interface ApiResponse<T = unknown> {
  data?: T;
  status: number;
  message?: string;
}

// Health Check Response
export interface HealthCheckResponse {
  status: string;
  message: string;
}

// Suggest Request (matches backend SuggestRequest)
export interface SuggestRequest {
  age: number;
  gender: string;
  height: number; // cm
  weight: number; // kg
  symptoms: string;
  lab_results?: string;
  drugs: string;
  fridge_contents?: string;
}

// BMI Response
export interface BmiResponse {
  age: number;
  gender: string;
  height_cm: number;
  weight_kg: number;
  bmi: number;
}

// Suggestion Response
export interface SuggestionResponse {
  suggestion: {
    supplements: Supplement[];
    foods: FoodRecommendation[];
    suggestions: GeneralSuggestion[];
  };
}

export interface Supplement {
  name: string;
  dosage: string;
  duration: string;
  notes: string;
}

export interface FoodRecommendation {
  name: string;
  reason: string;
  frequency: string;
}

export interface GeneralSuggestion {
  suggestion: string;
  reason: string;
}

// Drug Interactions Response
export interface DrugInteractionsResponse {
  status: string;
  drug_name: string;
  data: {
    drug_name: string;
    interactions: {
      drug_name: string;
      interactions: DrugInteraction[];
      warnings: unknown[];
      contraindications: unknown[];
      source: string;
      total_reports: number;
      last_updated: string;
    };
    adverse_events: AdverseEvent[];
  };
}

export interface DrugInteraction {
  interacting_drug: string;
  severity: "minor" | "moderate" | "major" | "contraindicated";
  description: string;
  clinical_effect: string;
}

export interface AdverseEvent {
  safetyreportid: string;
  receivedate: string;
  serious: string;
  patient: {
    patientonsetage?: string;
    patientonsetageunit?: string;
    patientsex?: string;
    reaction?: unknown[];
    drug?: unknown[];
  };
}

// API Error Response
export interface ApiErrorResponse {
  detail: string;
  status_code?: number;
}

// Custom Error for API
export class ApiError extends Error {
  public status: number;
  public data?: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

// Request configuration
export interface ApiConfig {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
}
