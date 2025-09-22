// Health Check Status Component - Simple example of API integration
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useHealthCheck } from "@/lib/api/hooks";
import { CheckCircle, XCircle, Loader2, RefreshCw } from "lucide-react";

export function HealthCheckStatus() {
  const { data, isLoading, error, refetch } = useHealthCheck({
    refetchInterval: 30000, // Check every 30 seconds
    retry: 2,
  });

  const getStatusIcon = () => {
    if (isLoading) {
      return <Loader2 className="w-4 h-4 animate-spin" />;
    }
    if (error) {
      return <XCircle className="w-4 h-4 text-red-500" />;
    }
    if (data?.data?.status === "ok") {
      return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
    return null;
  };

  const getStatusText = () => {
    if (isLoading) return "Checking...";
    if (error) return "Backend Offline";
    if (data?.data?.status === "ok") return "Backend Online";
    return "Unknown";
  };

  const getStatusVariant = () => {
    if (isLoading) return "secondary";
    if (error) return "destructive";
    if (data?.data?.status === "ok") return "default";
    return "outline";
  };

  return (
    <div className="flex items-center gap-2">
      <Badge variant={getStatusVariant()} className="flex items-center gap-1">
        {getStatusIcon()}
        {getStatusText()}
      </Badge>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => refetch()}
        disabled={isLoading}
        title="Refresh health check"
      >
        <RefreshCw className="w-3 h-3" />
      </Button>

      {error && (
        <span className="text-xs text-muted-foreground">{error.message}</span>
      )}
    </div>
  );
}
