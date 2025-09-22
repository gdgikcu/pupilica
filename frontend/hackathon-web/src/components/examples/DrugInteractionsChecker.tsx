// Drug Interactions Checker Component
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, AlertTriangle, Search, Info } from "lucide-react";
import { useDrugInteractions } from "@/lib/api/hooks";

export function DrugInteractionsChecker() {
  const [drugName, setDrugName] = useState("");
  const [searchedDrug, setSearchedDrug] = useState("");

  // Only query when we have a searched drug
  const { data, isLoading, error, refetch } = useDrugInteractions(
    searchedDrug,
    {
      enabled: !!searchedDrug,
    }
  );

  const handleSearch = () => {
    if (drugName.trim()) {
      setSearchedDrug(drugName.trim().toLowerCase());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "major":
      case "contraindicated":
        return "destructive";
      case "moderate":
        return "secondary";
      case "mild":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          Drug Interactions Checker
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search Input */}
        <div className="flex gap-2">
          <div className="flex-1">
            <Label htmlFor="drug-search">Drug Name</Label>
            <Input
              id="drug-search"
              value={drugName}
              onChange={(e) => setDrugName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter drug name (e.g., aspirin, ibuprofen, warfarin)"
            />
          </div>
          <div className="flex items-end">
            <Button
              onClick={handleSearch}
              disabled={!drugName.trim() || isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <Alert>
            <Loader2 className="h-4 w-4 animate-spin" />
            <AlertDescription>
              Checking drug interactions for <strong>{searchedDrug}</strong>...
            </AlertDescription>
          </Alert>
        )}

        {/* Error State */}
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Error:</strong> {error.message}
              <br />
              <Button
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={() => refetch()}
              >
                Try Again
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Results */}
        {data && data.data && (
          <div className="space-y-4">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Drug:</strong> {data.data.drug_name}
                <br />
                <strong>Interactions Found:</strong>{" "}
                {data.data.interactions.length}
              </AlertDescription>
            </Alert>

            {data.data.interactions.length > 0 ? (
              <div className="space-y-3">
                <h4 className="font-semibold">Drug Interactions:</h4>
                {data.data.interactions.map((interaction, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="font-medium">
                        {interaction.interacting_drug}
                      </h5>
                      <Badge variant={getSeverityColor(interaction.severity)}>
                        {interaction.severity.toUpperCase()}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {interaction.description}
                    </p>

                    {interaction.mechanism && (
                      <div className="text-sm">
                        <strong>Mechanism:</strong> {interaction.mechanism}
                      </div>
                    )}

                    {interaction.management && (
                      <div className="text-sm">
                        <strong>Management:</strong> {interaction.management}
                      </div>
                    )}

                    <div className="text-xs text-muted-foreground">
                      Source: {interaction.source}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  No known drug interactions found for{" "}
                  <strong>{data.data.drug_name}</strong>.
                </AlertDescription>
              </Alert>
            )}

            {/* Metadata */}
            <div className="text-xs text-muted-foreground pt-4 border-t">
              <div>
                <strong>Data Sources:</strong> {data.data.sources.join(", ")}
              </div>
              <div>
                <strong>Last Updated:</strong> {data.data.last_updated}
              </div>
            </div>
          </div>
        )}

        {/* Info */}
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription className="text-sm">
            <strong>Disclaimer:</strong> This tool provides general drug
            interaction information. Always consult with a healthcare
            professional before making any medication decisions.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
