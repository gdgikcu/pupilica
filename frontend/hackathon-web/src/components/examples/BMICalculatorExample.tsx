// Example Integration - BMI Calculator Component using API service
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Calculator, AlertCircle } from "lucide-react";
import { useBMICalculation } from "@/lib/api/hooks";
import { SuggestRequest } from "@/lib/api/types";

export function BMICalculatorExample() {
  const [formData, setFormData] = useState({
    age: 30,
    gender: "female",
    height: 165,
    weight: 65,
  });

  // Using the API hook
  const bmiMutation = useBMICalculation({
    onSuccess: (response) => {
      console.log("BMI calculation successful:", response.data);
    },
    onError: (error) => {
      console.error("BMI calculation failed:", error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create API request payload
    const requestData: SuggestRequest = {
      age: formData.age,
      gender: formData.gender,
      height: formData.height,
      weight: formData.weight,
      symptoms: "",
      drugs: "",
      lab_results: "",
      fridge_contents: "",
    };

    // Call the API
    bmiMutation.mutate(requestData);
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          BMI Calculator
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              value={formData.age}
              onChange={(e) =>
                handleInputChange("age", parseInt(e.target.value))
              }
              min="1"
              max="120"
              required
            />
          </div>

          <div>
            <Label htmlFor="gender">Gender</Label>
            <select
              id="gender"
              className="w-full p-2 border rounded-md"
              value={formData.gender}
              onChange={(e) => handleInputChange("gender", e.target.value)}
              required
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
              min="50"
              max="250"
              required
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
              min="20"
              max="300"
              step="0.1"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={bmiMutation.isPending}
          >
            {bmiMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Calculating...
              </>
            ) : (
              "Calculate BMI"
            )}
          </Button>
        </form>

        {/* Success Result */}
        {bmiMutation.isSuccess && bmiMutation.data && (
          <Alert className="mt-4">
            <AlertDescription>
              <div className="space-y-2">
                <p>
                  <strong>BMI Result:</strong> {bmiMutation.data.data?.bmi}
                </p>
                <p>
                  <strong>Height:</strong> {bmiMutation.data.data?.height_cm} cm
                </p>
                <p>
                  <strong>Weight:</strong> {bmiMutation.data.data?.weight_kg} kg
                </p>
                <p>
                  <strong>Age:</strong> {bmiMutation.data.data?.age}
                </p>
                <p>
                  <strong>Gender:</strong> {bmiMutation.data.data?.gender}
                </p>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {/* Error Display */}
        {bmiMutation.isError && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Error:</strong> {bmiMutation.error?.message}
              {bmiMutation.error?.status && (
                <span className="block text-sm mt-1">
                  Status Code: {bmiMutation.error.status}
                </span>
              )}
            </AlertDescription>
          </Alert>
        )}

        {/* Reset button */}
        {(bmiMutation.isSuccess || bmiMutation.isError) && (
          <Button
            variant="outline"
            className="w-full mt-2"
            onClick={() => bmiMutation.reset()}
          >
            Reset
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
