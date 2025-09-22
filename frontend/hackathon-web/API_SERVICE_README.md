# Health API Service Documentation

This document describes the frontend API service implementation for the health application. The service provides a clean, type-safe interface to interact with the backend API endpoints.

## Architecture Overview

The API service follows SOLID principles and uses a layered architecture:

```
src/lib/api/
├── index.ts       # Main exports
├── types.ts       # TypeScript interfaces and types
├── config.ts      # Configuration and environment variables
├── client.ts      # Base API client with axios
├── health.ts      # Health-specific API endpoints
└── hooks.ts       # React Query hooks for easy integration
```

## Key Features

### 1. Type Safety

- Full TypeScript support with proper interfaces
- Request/response type validation
- Generic error handling

### 2. Error Handling

- Custom `ApiError` class with status codes
- Network error detection
- Structured error responses

### 3. Configuration

- Environment-based configuration
- Configurable base URL, timeout, and retry settings
- Development logging

### 4. React Query Integration

- Custom hooks for each endpoint
- Caching and background updates
- Loading and error states

## API Endpoints

### Health Check

- **Endpoint**: `GET /api/v1/health`
- **Purpose**: Verify backend connectivity
- **Response**: `{ status: "ok", message: "backend is working" }`

### BMI Calculation

- **Endpoint**: `POST /api/v1/bmi`
- **Purpose**: Calculate BMI from user data
- **Request**: `SuggestRequest` object
- **Response**: BMI calculation with user data

### Health Suggestion

- **Endpoint**: `POST /api/v1/suggest`
- **Purpose**: Get AI-powered health suggestions
- **Request**: `SuggestRequest` object
- **Response**: Health recommendation

## Usage Examples

### 1. Basic API Service Usage

```typescript
import { healthApiService } from "@/lib/api";

// Health check
const healthResponse = await healthApiService.healthCheck();
console.log(healthResponse.data?.status); // "ok"

// BMI calculation
const bmiData = {
  age: 30,
  gender: "female",
  height: 165,
  weight: 65,
  symptoms: "Headache",
  drugs: "Vitamin D",
  lab_results: "",
  fridge_contents: "",
};

const bmiResponse = await healthApiService.calculateBMI(bmiData);
console.log(bmiResponse.data?.bmi); // calculated BMI
```

### 2. React Query Hooks Usage

```typescript
import { useHealthCheck, useBMICalculation } from "@/lib/api/hooks";

function HealthComponent() {
  // Health check query
  const { data, isLoading, error } = useHealthCheck();

  // BMI calculation mutation
  const bmiMutation = useBMICalculation({
    onSuccess: (data) => {
      console.log("BMI calculated:", data.data?.bmi);
    },
    onError: (error) => {
      console.error("BMI calculation failed:", error.message);
    },
  });

  const handleCalculateBMI = () => {
    bmiMutation.mutate(userData);
  };

  return (
    <div>
      {isLoading && <p>Checking health...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && <p>Backend status: {data.data?.status}</p>}

      <button onClick={handleCalculateBMI}>Calculate BMI</button>
    </div>
  );
}
```

### 3. Error Handling

```typescript
import { ApiError } from "@/lib/api";

try {
  const response = await healthApiService.getSuggestion(data);
  console.log(response.data?.suggestion);
} catch (error) {
  if (error instanceof ApiError) {
    console.error(`API Error ${error.status}: ${error.message}`);
    console.error("Error data:", error.data);
  } else {
    console.error("Unexpected error:", error);
  }
}
```

## Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8000
VITE_API_TIMEOUT=30000
VITE_API_RETRY_ATTEMPTS=3
VITE_API_RETRY_DELAY=1000
```

### Runtime Configuration

```typescript
import { healthApiService } from "@/lib/api";

// Change base URL at runtime
healthApiService.setBaseURL("https://your-api-domain.com");

// Change timeout
healthApiService.setTimeout(60000);
```

## Request/Response Types

### SuggestRequest

```typescript
interface SuggestRequest {
  age: number;
  gender: string;
  height: number; // cm
  weight: number; // kg
  symptoms: string;
  lab_results?: string;
  drugs: string;
  fridge_contents?: string;
}
```

### API Responses

```typescript
interface BmiResponse {
  age: number;
  gender: string;
  height_cm: number;
  weight_kg: number;
  bmi: number;
}

interface SuggestionResponse {
  suggestion: string;
}
```

## Testing

### API Test Page

Visit `/api-test` to access the interactive API test page where you can:

- Test all endpoints with sample data
- View real-time responses
- Handle error scenarios
- Modify request parameters

### Unit Testing

```typescript
import { healthApiService } from "@/lib/api";
import { vi } from "vitest";

// Mock API responses
vi.mock("@/lib/api/health", () => ({
  healthApiService: {
    healthCheck: vi.fn().mockResolvedValue({
      data: { status: "ok", message: "backend is working" },
      status: 200,
    }),
  },
}));
```

## Backend Requirements

The frontend API service expects a FastAPI backend with these endpoints:

1. **Health Check**: `GET /api/v1/health`
2. **BMI Calculation**: `POST /api/v1/bmi`
3. **Health Suggestions**: `POST /api/v1/suggest`

Ensure your backend:

- Accepts JSON requests
- Returns appropriate HTTP status codes
- Implements CORS for frontend domain
- Follows the expected request/response format

## Error Scenarios

The API service handles these error scenarios:

1. **Network Errors**: No internet connection
2. **Server Errors**: Backend is down (500 errors)
3. **Validation Errors**: Invalid request data (400 errors)
4. **Not Found**: Endpoint doesn't exist (404 errors)
5. **Timeout**: Request takes too long

All errors are wrapped in the `ApiError` class with proper status codes and messages.

## Best Practices

1. **Use React Query hooks** for better caching and state management
2. **Handle loading states** appropriately in UI components
3. **Implement retry logic** for transient failures
4. **Log errors** for debugging in development
5. **Validate data** before sending API requests
6. **Use TypeScript** for better development experience
7. **Test error scenarios** to ensure robust error handling

## Development Workflow

1. Start your backend server on `http://localhost:8000`
2. Run the frontend development server: `npm run dev`
3. Visit `/api-test` to test endpoints interactively
4. Use browser DevTools to monitor network requests
5. Check console for detailed API logs (development mode)

## Production Considerations

1. Update `VITE_API_BASE_URL` to production backend URL
2. Configure proper error tracking (e.g., Sentry)
3. Implement authentication tokens if required
4. Set up monitoring for API health checks
5. Configure appropriate CORS settings on backend
