import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import * as React from "react";
import { Loader2, RefreshCw, TrendingUp, TrendingDown, Activity } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from "recharts";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

import { getSeoDashboard } from "@/lib/seo-dashboard.functions";

export const Route = createFileRoute("/admin/seo-dashboard")({
  ssr: false,
  component: Page,
  head: () => ({
    meta: [
      { title: "SEO Dashboard — Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

type Data = Awaited<ReturnType<typeof getSeoDashboard>>;

function Page() {
  const [state, setState] = React.useState<"loading" | "ok" | "denied">("loading");
  React.useEffect(() => {
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) return setState("denied");
      const { data: isAdmin } = await supabase.rpc("has_role", {
        _user_id: userData.user.id,
        _role: "admin",
      });
      setState(isAdmin ? "ok" : "denied");
    })();
  }, []);
  if (state === "loading") return <div className="p-8"><Loader2 className="animate-spin" /></div>;
  if (state === "denied")
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold">Admin access required</h1>
      </div>
    );
  return <Dashboard />;
}

function Dashboard() {
  const run = useServerFn(getSeoDashboard);
  const [data, setData] = React.useState<Data | null>(null);
  const [loading, setLoading] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      setData(await run());
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [run]);

  React.useEffect(() => { load(); }, [load]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">SEO Dashboard</h1>
          <p className="text-muted-foreground">
            Semrush data for {data?.target ?? "snaptok.org"}
            {data ? ` · updated ${new Date(data.fetchedAt).toLocaleTimeString()}` : ""}
          </p>
        </div>
        <Button onClick={load} disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
          Refresh
        </Button>
      </div>

      {!data && loading && <Loader2 className="animate-spin" />}

      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-4">
            <Stat label="Organic Keywords" value={(data.overview?.organicKeywords ?? 0).toLocaleString()} />
            <Stat label="Est. Organic Traffic" value={(data.overview?.organicTraffic ?? 0).toLocaleString()} />
            <Stat
              label="Site Health"
              value={`${data.health.score}/100`}
              icon={<Activity className="h-4 w-4" />}
            />
            <Stat
              label="Traffic Δ (last period)"
              value={`${data.health.trafficDeltaPct >= 0 ? "+" : ""}${data.health.trafficDeltaPct}%`}
              icon={
                data.health.trafficDeltaPct >= 0
                  ? <TrendingUp className="h-4 w-4 text-green-600" />
                  : <TrendingDown className="h-4 w-4 text-destructive" />
              }
              tone={data.health.trafficDeltaPct < 0 ? "danger" : undefined}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Organic traffic & keywords over time</CardTitle>
              <CardDescription>Semrush monthly history</CardDescription>
            </CardHeader>
            <CardContent className="h-72">
              {data.history.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.history}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="date" fontSize={11} />
                    <YAxis yAxisId="l" fontSize={11} />
                    <YAxis yAxisId="r" orientation="right" fontSize={11} />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="l" type="monotone" dataKey="organicTraffic" stroke="hsl(var(--primary))" name="Traffic" dot={false} />
                    <Line yAxisId="r" type="monotone" dataKey="organicKeywords" stroke="hsl(var(--destructive))" name="Keywords" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-sm text-muted-foreground">No history yet. Semrush needs a few weeks of tracking data.</div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Top organic keywords</CardTitle>
              <CardDescription>
                {data.health.top10Share}% of tracked keywords are in the top 10.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Keyword</TableHead>
                    <TableHead className="text-right">Pos</TableHead>
                    <TableHead className="text-right">Δ</TableHead>
                    <TableHead className="text-right">Vol/mo</TableHead>
                    <TableHead className="text-right">Traffic %</TableHead>
                    <TableHead>URL</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.topKeywords.map((k) => {
                    const delta = k.previousPosition ? k.previousPosition - k.position : 0;
                    return (
                      <TableRow key={k.keyword + k.url}>
                        <TableCell className="max-w-[260px] truncate">{k.keyword}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={k.position <= 3 ? "default" : k.position <= 10 ? "secondary" : "outline"}>
                            {k.position}
                          </Badge>
                        </TableCell>
                        <TableCell className={`text-right ${delta > 0 ? "text-green-600" : delta < 0 ? "text-destructive" : ""}`}>
                          {delta > 0 ? `↑${delta}` : delta < 0 ? `↓${Math.abs(delta)}` : "—"}
                        </TableCell>
                        <TableCell className="text-right">{k.searchVolume.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{k.traffic.toFixed(2)}</TableCell>
                        <TableCell className="max-w-[280px] truncate font-mono text-xs text-muted-foreground">
                          {k.url.replace(/^https?:\/\/[^/]+/, "")}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {!data.topKeywords.length && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-muted-foreground">
                        No keyword data returned by Semrush.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

function Stat({
  label, value, tone, icon,
}: { label: string; value: string; tone?: "danger"; icon?: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {icon}{label}
        </div>
        <div className={`mt-1 text-2xl font-bold ${tone === "danger" ? "text-destructive" : ""}`}>
          {value}
        </div>
      </CardContent>
    </Card>
  );
}