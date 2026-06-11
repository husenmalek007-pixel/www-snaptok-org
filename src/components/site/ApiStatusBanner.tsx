import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, AlertTriangle, KeyRound, Loader2, RefreshCw } from "lucide-react";
import { getApiStatus } from "@/lib/api-status.functions";
import { Button } from "@/components/ui/button";

export function ApiStatusBanner() {
  const fn = useServerFn(getApiStatus);
  const { data, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["api-status"],
    queryFn: () => fn(),
    staleTime: 60_000,
  });

  if (isLoading) {
    return (
      <div className="mx-auto mt-4 flex max-w-2xl items-center gap-2 rounded-lg border border-border/60 bg-card p-3 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        Checking extractor API status…
      </div>
    );
  }
  if (!data) return null;

  const tone =
    data.state === "active"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
      : data.state === "unreachable"
        ? "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
        : "border-destructive/30 bg-destructive/10 text-destructive";

  const Icon =
    data.state === "active" ? CheckCircle2 : data.state === "missing_key" ? KeyRound : AlertTriangle;

  const title =
    data.state === "active"
      ? "Extractor API active"
      : data.state === "missing_key"
        ? "API key not configured"
        : data.state === "unreachable"
          ? "Extractor API unreachable"
          : "Extractor API inactive";

  return (
    <div className={`mx-auto mt-4 flex max-w-2xl items-start gap-3 rounded-lg border p-3 text-sm ${tone}`}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="flex-1">
        <p className="font-medium">{title}</p>
        <p className="mt-0.5 text-xs opacity-90">{data.message}</p>
        {data.state === "inactive" && (
          <p className="mt-1 text-xs opacity-90">
            Activate a package on{" "}
            <a href="https://zm.io.vn" target="_blank" rel="noopener noreferrer" className="underline">
              zm.io.vn
            </a>{" "}
            for this API key, then re-check.
          </p>
        )}
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => refetch()}
        disabled={isFetching}
        className="h-7 gap-1 text-xs"
      >
        <RefreshCw className={`h-3 w-3 ${isFetching ? "animate-spin" : ""}`} />
        Re-check
      </Button>
    </div>
  );
}