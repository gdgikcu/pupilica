// API Test Page - Test all endpoints with proper error handling
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  useHealthCheck,
  useBMICalculation,
  useHealthSuggestion,
  useBMIAndSuggestion,
  useDrugInteractions,
} from "@/lib/api/hooks";
import { SuggestRequest } from "@/lib/api/types";
import { CheckCircle, XCircle, AlertCircle, Loader2 } from "lucide-react";

export function ApiTestPage() {
  // State for form data
  const [formData, setFormData] = useState<SuggestRequest>({
    age: 30,
    gender: "female",
    height: 165,
    weight: 65,
    symptoms: "Baş ağrısı, yorgunluk",
    lab_results: "Hemoglobin: 12.5 g/dL",
    drugs: "Vitamin D3, Multivitamin",
    fridge_contents: "Sebze, meyve, et, süt ürünleri",
  });

  // State for drug interactions
  const [drugName, setDrugName] = useState("aspirin");

  // API hooks
  const healthCheck = useHealthCheck();
  const bmiMutation = useBMICalculation();
  const suggestionMutation = useHealthSuggestion();
  const combinedMutation = useBMIAndSuggestion();
  const drugInteractions = useDrugInteractions(drugName);

  // Handle input changes
  const handleInputChange = (
    field: keyof SuggestRequest,
    value: string | number
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Test BMI calculation
  const handleTestBMI = () => {
    bmiMutation.mutate(formData);
  };

  // Test suggestion
  const handleTestSuggestion = () => {
    suggestionMutation.mutate(formData);
  };

  // Test combined BMI and suggestion
  const handleTestCombined = () => {
    combinedMutation.calculateBMIAndGetSuggestion(formData);
  };

  // Status component
  const StatusBadge = ({
    isLoading,
    isError,
    isSuccess,
    error,
  }: {
    isLoading: boolean;
    isError: boolean;
    isSuccess: boolean;
    error?: Error | null;
  }) => {
    if (isLoading) {
      return (
        <Badge variant="secondary" className="gap-1">
          <Loader2 className="w-3 h-3 animate-spin" />
          Loading...
        </Badge>
      );
    }
    if (isError) {
      return (
        <Badge variant="destructive" className="gap-1">
          <XCircle className="w-3 h-3" />
          Error: {error?.message}
        </Badge>
      );
    }
    if (isSuccess) {
      return (
        <Badge variant="default" className="gap-1 bg-green-500">
          <CheckCircle className="w-3 h-3" />
          Success
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="gap-1">
        <AlertCircle className="w-3 h-3" />
        Not tested
      </Badge>
    );
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-2">API Service Test Page</h1>
        <p className="text-muted-foreground">Test all health API endpoints</p>
      </div>

      {/* Health Check Test */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Health Check Test
            <StatusBadge
              isLoading={healthCheck.isLoading}
              isError={healthCheck.isError}
              isSuccess={healthCheck.isSuccess}
              error={healthCheck.error}
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            onClick={() => healthCheck.refetch()}
            disabled={healthCheck.isLoading}
          >
            {healthCheck.isLoading ? "Testing..." : "Test Health Check"}
          </Button>

          {healthCheck.data && (
            <Alert className="mt-4">
              <AlertDescription>
                <strong>Response:</strong>{" "}
                {JSON.stringify(healthCheck.data.data, null, 2)}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Form Data */}
      <Card>
        <CardHeader>
          <CardTitle>Test Data Form</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) =>
                  handleInputChange("age", parseInt(e.target.value))
                }
              />
            </div>
            <div>
              <Label htmlFor="gender">Gender</Label>
              <select
                id="gender"
                className="w-full p-2 border rounded"
                value={formData.gender}
                onChange={(e) => handleInputChange("gender", e.target.value)}
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>
            <div>
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                value={formData.height}
                onChange={(e) =>
                  handleInputChange("height", parseFloat(e.target.value))
                }
              />
            </div>
            <div>
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                value={formData.weight}
                onChange={(e) =>
                  handleInputChange("weight", parseFloat(e.target.value))
                }
              />
            </div>
          </div>

          <div>
            <Label htmlFor="symptoms">Symptoms</Label>
            <Textarea
              id="symptoms"
              value={formData.symptoms}
              onChange={(e) => handleInputChange("symptoms", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="lab_results">Lab Results</Label>
            <Textarea
              id="lab_results"
              value={formData.lab_results || ""}
              onChange={(e) => handleInputChange("lab_results", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="drugs">Current Medications</Label>
            <Textarea
              id="drugs"
              value={formData.drugs}
              onChange={(e) => handleInputChange("drugs", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="fridge_contents">Fridge Contents</Label>
            <Textarea
              id="fridge_contents"
              value={formData.fridge_contents || ""}
              onChange={(e) =>
                handleInputChange("fridge_contents", e.target.value)
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* BMI Test */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            BMI Calculation Test
            <StatusBadge
              isLoading={bmiMutation.isPending}
              isError={bmiMutation.isError}
              isSuccess={bmiMutation.isSuccess}
              error={bmiMutation.error}
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={handleTestBMI} disabled={bmiMutation.isPending}>
            {bmiMutation.isPending ? "Calculating..." : "Test BMI Calculation"}
          </Button>

          {bmiMutation.data && (
            <Alert className="mt-4">
              <AlertDescription>
                <strong>BMI Result:</strong>
                <pre className="mt-2 text-sm">
                  {JSON.stringify(bmiMutation.data.data, null, 2)}
                </pre>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Suggestion Test */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Health Suggestion Test
            <StatusBadge
              isLoading={suggestionMutation.isPending}
              isError={suggestionMutation.isError}
              isSuccess={suggestionMutation.isSuccess}
              error={suggestionMutation.error}
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            onClick={handleTestSuggestion}
            disabled={suggestionMutation.isPending}
          >
            {suggestionMutation.isPending
              ? "Getting Suggestion..."
              : "Test Health Suggestion"}
          </Button>

          {suggestionMutation.data && (
            <Alert className="mt-4">
              <AlertDescription>
                <strong>Suggestion:</strong>
                <div className="mt-2 p-3 bg-muted rounded">
                  {suggestionMutation.data.data?.suggestion}
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Drug Interactions Test */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Drug Interactions Test
            <StatusBadge
              isLoading={drugInteractions.isLoading}
              isError={drugInteractions.isError}
              isSuccess={drugInteractions.isSuccess}
              error={drugInteractions.error}
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="drug-name">Drug Name</Label>
              <Input
                id="drug-name"
                value={drugName}
                onChange={(e) => setDrugName(e.target.value)}
                placeholder="Enter drug name (e.g., aspirin, ibuprofen)"
              />
            </div>

            <Button
              onClick={() => drugInteractions.refetch()}
              disabled={drugInteractions.isLoading || !drugName}
            >
              {drugInteractions.isLoading
                ? "Checking Interactions..."
                : "Check Drug Interactions"}
            </Button>
          </div>

          {drugInteractions.data && (
            <Alert className="mt-4">
              <AlertDescription>
                <strong>
                  Drug Interactions for {drugInteractions.data.data?.drug_name}:
                </strong>
                <div className="mt-2 space-y-2">
                  {drugInteractions.data.data?.interactions.map(
                    (interaction, index) => (
                      <div
                        key={index}
                        className="p-3 bg-muted rounded border-l-4 border-l-orange-500"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <strong>{interaction.interacting_drug}</strong>
                          <Badge
                            variant={
                              interaction.severity === "major"
                                ? "destructive"
                                : interaction.severity === "moderate"
                                ? "secondary"
                                : "outline"
                            }
                          >
                            {interaction.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {interaction.description}
                        </p>
                        {interaction.management && (
                          <p className="text-sm mt-1">
                            <strong>Management:</strong>{" "}
                            {interaction.management}
                          </p>
                        )}
                      </div>
                    )
                  )}
                  {drugInteractions.data.data?.interactions.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                      No interactions found for this drug.
                    </p>
                  )}
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  <strong>Sources:</strong>{" "}
                  {drugInteractions.data.data?.sources.join(", ")}
                  <br />
                  <strong>Last Updated:</strong>{" "}
                  {drugInteractions.data.data?.last_updated}
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Combined Test */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Combined BMI + Suggestion Test
            <StatusBadge
              isLoading={combinedMutation.isLoading}
              isError={!!combinedMutation.error}
              isSuccess={false} // Will be true when we have results
              error={combinedMutation.error}
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            onClick={handleTestCombined}
            disabled={combinedMutation.isLoading}
          >
            {combinedMutation.isLoading ? "Processing..." : "Test Combined API"}
          </Button>

          <div className="mt-4 space-y-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => combinedMutation.reset()}
            >
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      <Separator />

      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>Note:</strong> This page tests the API endpoints. The backend
          is running on{" "}
          <code className="bg-muted px-1 rounded">
            http://192.168.1.157:8000
          </code>
          .
          <br />
          <strong>Available endpoints:</strong> Health Check, BMI Calculation,
          Health Suggestions, Drug Interactions
          <br />
          <strong>If you see network errors:</strong> Ensure the backend is
          running and accessible.
        </AlertDescription>
      </Alert>
    </div>
  );
}
