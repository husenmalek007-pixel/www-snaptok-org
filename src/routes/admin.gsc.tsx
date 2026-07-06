import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import * as React from "react";
import { Loader2, RefreshCw, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { listSites, getPerformance, inspectUrl, listSitemaps } from "@/lib/gsc.functions";

export const Route = createFileRoute("/admin/gsc")({
  ssr: false,
  component: GscDashboard,
  head: () => ({
    meta: [
      { title: "Google Search Console — Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function fmtNum(n: number) {
  return new Intl.NumberFormat("en-US").format(Math.round(n));
}
function fmtPct(n: number) {
  return `${(n * 100).toFixed(2)}%`;
}

function GscDashboard() {
  const [authState, setAuthState] = React.useState<"loading" | "ok" | "denied">("loading");

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) {
        if (!cancelled) setAuthState("denied");
        return;
      }
      const { data: isAdmin } = await supabase.rpc("has_role", {
        _user_id: userData.user.id,
        _role: "admin",
      });
      if (!cancelled) setAuthState(isAdmin ? "ok" : "denied");
    })();
    return () => { cancelled = true; };
  }, []);

  if (authState === "loading") {
    return <div className="p-8"><Loader2 className="animate-spin" /></div>;
  }
  if (authState === "denied") {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold">Admin access required</h1>
        <p className="mt-2 text-muted-foreground">Sign in with an admin account to view Search Console data.</p>
      </div>
    );
  }
  return <Dashboard />;
}

function Dashboard() {
  const runListSites = useServerFn(listSites);
  const runPerf = useServerFn(getPerformance);
  const runInspect = useServerFn(inspectUrl);
  const runSitemaps = useServerFn(listSitemaps);

  const [sites, setSites] = React.useState<{ siteUrl: string; permissionLevel: string }[]>([]);
  const [site, setSite] = React.useState<string>("");
  const [loadingSites, setLoadingSites] = React.useState(true);

  const [days, setDays] = React.useState(28);
  const [dimension, setDimension] = React.useState<"query" | "page">("query");
  const [perf, setPerf] = React.useState<any>(null);
  const [loadingPerf, setLoadingPerf] = React.useState(false);

  const [inspectInput, setInspectInput] = React.useState("");
  const [inspection, setInspection] = React.useState<any>(null);
  const [loadingInspect, setLoadingInspect] = React.useState(false);

  const [sitemaps, setSitemaps] = React.useState<any[]>([]);
  const [loadingSitemaps, setLoadingSitemaps] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      try {
        const { sites } = await runListSites();
        setSites(sites);
        if (sites.length && !site) setSite(sites[0].siteUrl);
      } catch (e: any) {
        toast.error(e.message ?? "Failed to load sites");
      } finally {
        setLoadingSites(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadPerf = React.useCallback(async () => {
    if (!site) return;
    setLoadingPerf(true);
    try {
      const res = await runPerf({ data: { siteUrl: site, days, dimensions: [dimension], rowLimit: 100 } });
      setPerf(res);
    } catch (e: any) {
      toast.error(e.message ?? "Failed to load performance data");
    } finally {
      setLoadingPerf(false);
    }
  }, [site, days, dimension, runPerf]);

  const loadSitemaps = React.useCallback(async () => {
    if (!site) return;
    setLoadingSitemaps(true);
    try {
      const { sitemaps } = await runSitemaps({ data: { siteUrl: site } });
      setSitemaps(sitemaps);
    } catch (e: any) {
      toast.error(e.message ?? "Failed to load sitemaps");
    } finally {
      setLoadingSitemaps(false);
    }
  }, [site, runSitemaps]);

  React.useEffect(() => {
    if (site) { loadPerf(); loadSitemaps(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [site]);

  const doInspect = async () => {
    if (!site || !inspectInput) return;
    setLoadingInspect(true);
    try {
      const res = await runInspect({ data: { siteUrl: site, inspectionUrl: inspectInput } });
      setInspection(res);
    } catch (e: any) {
      toast.error(e.message ?? "Inspection failed");
    } finally {
      setLoadingInspect(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold">Google Search Console</h1>
        <p className="text-muted-foreground">Live indexing and performance data from your GSC properties.</p>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Property</CardTitle></CardHeader>
        <CardContent>
          {loadingSites ? (
            <Loader2 className="animate-spin" />
          ) : sites.length === 0 ? (
            <p className="text-sm text-muted-foreground">No verified sites found in the connected GSC account.</p>
          ) : (
            <Select value={site} onValueChange={setSite}>
              <SelectTrigger className="max-w-md"><SelectValue /></SelectTrigger>
              <SelectContent>
                {sites.map((s) => (
                  <SelectItem key={s.siteUrl} value={s.siteUrl}>
                    {s.siteUrl} <span className="ml-2 text-xs text-muted-foreground">({s.permissionLevel})</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="performance">
        <TabsList>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="inspect">URL Inspection</TabsTrigger>
          <TabsTrigger value="sitemaps">Sitemaps</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-4">
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <Label>Range</Label>
              <Select value={String(days)} onValueChange={(v) => setDays(Number(v))}>
                <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">7 days</SelectItem>
                  <SelectItem value="28">28 days</SelectItem>
                  <SelectItem value="90">90 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Group by</Label>
              <Select value={dimension} onValueChange={(v) => setDimension(v as "query" | "page")}>
                <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="query">Query</SelectItem>
                  <SelectItem value="page">Page</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={loadPerf} disabled={loadingPerf}>
              {loadingPerf ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
              Refresh
            </Button>
          </div>

          {perf && (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard label="Clicks" value={fmtNum(perf.totals.clicks)} />
                <StatCard label="Impressions" value={fmtNum(perf.totals.impressions)} />
                <StatCard label="Avg CTR" value={fmtPct(perf.totals.ctr)} />
              </div>
              <Card>
                <CardHeader><CardTitle className="text-base">Top {dimension === "query" ? "queries" : "pages"}</CardTitle>
                  <CardDescription>{perf.range.startDate} → {perf.range.endDate}</CardDescription>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{dimension === "query" ? "Query" : "Page"}</TableHead>
                        <TableHead className="text-right">Clicks</TableHead>
                        <TableHead className="text-right">Impr.</TableHead>
                        <TableHead className="text-right">CTR</TableHead>
                        <TableHead className="text-right">Position</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {perf.rows.map((r: any, i: number) => (
                        <TableRow key={i}>
                          <TableCell className="max-w-[420px] truncate">{r.keys[0]}</TableCell>
                          <TableCell className="text-right">{fmtNum(r.clicks)}</TableCell>
                          <TableCell className="text-right">{fmtNum(r.impressions)}</TableCell>
                          <TableCell className="text-right">{fmtPct(r.ctr)}</TableCell>
                          <TableCell className="text-right">{r.position.toFixed(1)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        <TabsContent value="inspect" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Inspect URL</CardTitle>
              <CardDescription>Check indexation status, coverage, canonical, and last crawl.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2">
                <Input
                  placeholder="https://snaptok.org/some-page"
                  value={inspectInput}
                  onChange={(e) => setInspectInput(e.target.value)}
                />
                <Button onClick={doInspect} disabled={loadingInspect || !inspectInput}>
                  {loadingInspect ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                  Inspect
                </Button>
              </div>
              {inspection?.indexStatusResult && (
                <div className="grid gap-3 rounded-lg border p-4 text-sm sm:grid-cols-2">
                  <div><span className="text-muted-foreground">Verdict:</span> <Badge>{inspection.indexStatusResult.verdict}</Badge></div>
                  <div><span className="text-muted-foreground">Coverage:</span> {inspection.indexStatusResult.coverageState}</div>
                  <div><span className="text-muted-foreground">Robots:</span> {inspection.indexStatusResult.robotsTxtState}</div>
                  <div><span className="text-muted-foreground">Indexing:</span> {inspection.indexStatusResult.indexingState}</div>
                  <div><span className="text-muted-foreground">Page fetch:</span> {inspection.indexStatusResult.pageFetchState}</div>
                  <div><span className="text-muted-foreground">Last crawl:</span> {inspection.indexStatusResult.lastCrawlTime ?? "—"}</div>
                  <div className="sm:col-span-2"><span className="text-muted-foreground">Google canonical:</span> {inspection.indexStatusResult.googleCanonical ?? "—"}</div>
                  <div className="sm:col-span-2"><span className="text-muted-foreground">User canonical:</span> {inspection.indexStatusResult.userCanonical ?? "—"}</div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sitemaps" className="space-y-4">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Submitted sitemaps</CardTitle>
                <CardDescription>Status of every sitemap registered in GSC.</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={loadSitemaps} disabled={loadingSitemaps}>
                {loadingSitemaps ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              </Button>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Path</TableHead>
                    <TableHead>Last submitted</TableHead>
                    <TableHead>Last downloaded</TableHead>
                    <TableHead className="text-right">Errors</TableHead>
                    <TableHead className="text-right">Warnings</TableHead>
                    <TableHead>Pending</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sitemaps.map((s: any) => (
                    <TableRow key={s.path}>
                      <TableCell className="max-w-[360px] truncate">{s.path}</TableCell>
                      <TableCell>{s.lastSubmitted?.slice(0, 10) ?? "—"}</TableCell>
                      <TableCell>{s.lastDownloaded?.slice(0, 10) ?? "—"}</TableCell>
                      <TableCell className="text-right">{s.errors ?? 0}</TableCell>
                      <TableCell className="text-right">{s.warnings ?? 0}</TableCell>
                      <TableCell>{s.isPending ? "Yes" : "No"}</TableCell>
                    </TableRow>
                  ))}
                  {sitemaps.length === 0 && !loadingSitemaps && (
                    <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground">No sitemaps submitted.</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardHeader className="pb-2"><CardDescription>{label}</CardDescription></CardHeader>
      <CardContent><div className="text-3xl font-bold">{value}</div></CardContent>
    </Card>
  );
}