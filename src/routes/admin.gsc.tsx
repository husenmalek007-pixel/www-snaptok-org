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

import { listSites, getPerformance, inspectUrl, listSitemaps, bulkSubmitUrls, type BulkRow } from "@/lib/gsc.functions";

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
  const runBulk = useServerFn(bulkSubmitUrls);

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

  const [bulkSitemap, setBulkSitemap] = React.useState("https://www.snaptok.org/sitemap.xml");
  const [bulkList, setBulkList] = React.useState("");
  const [bulkMax, setBulkMax] = React.useState(200);
  const [bulkRows, setBulkRows] = React.useState<BulkRow[]>([]);
  const [bulkProgress, setBulkProgress] = React.useState<{ done: number; total: number } | null>(null);
  const [loadingBulk, setLoadingBulk] = React.useState(false);
  const bulkAbortRef = React.useRef(false);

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

  const collectUrls = async (): Promise<string[]> => {
    const pasted = bulkList
      .split(/\s+/)
      .map((s) => s.trim())
      .filter((s) => /^https?:\/\//.test(s));
    if (pasted.length) return [...new Set(pasted)];
    if (!bulkSitemap) return [];
    const res = await fetch(bulkSitemap);
    if (!res.ok) throw new Error(`Sitemap fetch failed: HTTP ${res.status}`);
    const xml = await res.text();
    const found = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    return [...new Set(found)];
  };

  const runBulkSubmit = async () => {
    if (!site) return;
    setLoadingBulk(true);
    setBulkRows([]);
    bulkAbortRef.current = false;
    try {
      const all = (await collectUrls()).slice(0, bulkMax);
      if (!all.length) {
        toast.error("No URLs found");
        setLoadingBulk(false);
        return;
      }
      setBulkProgress({ done: 0, total: all.length });
      const CHUNK = 5;
      for (let i = 0; i < all.length; i += CHUNK) {
        if (bulkAbortRef.current) break;
        const chunk = all.slice(i, i + CHUNK);
        try {
          const res = await runBulk({ data: { siteUrl: site, urls: chunk, skipIndexed: true } });
          setBulkRows((prev) => [...prev, ...res.rows]);
          setBulkProgress({ done: Math.min(i + chunk.length, all.length), total: all.length });
          if (res.quotaHit) {
            toast.warning("Google quota / rate limit hit — stopping.");
            break;
          }
        } catch (e: any) {
          setBulkRows((prev) => [
            ...prev,
            ...chunk.map((u) => ({ url: u, httpStatus: null, indexStatus: "error", submitted: "No" as const, notes: String(e.message ?? e).slice(0, 140) })),
          ]);
        }
      }
      toast.success("Bulk indexing finished");
    } catch (e: any) {
      toast.error(e.message ?? "Bulk submit failed");
    } finally {
      setLoadingBulk(false);
    }
  };

  const cancelBulk = () => { bulkAbortRef.current = true; };

  const downloadCsv = () => {
    const header = "URL,HTTP Status,Index Status,Request Submitted,Notes\n";
    const esc = (v: string) => `"${(v ?? "").replace(/"/g, '""')}"`;
    const body = bulkRows
      .map((r) => [esc(r.url), r.httpStatus ?? "", esc(r.indexStatus), r.submitted, esc(r.notes)].join(","))
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `gsc-indexing-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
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
          <TabsTrigger value="bulk">Bulk Indexing</TabsTrigger>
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
                  placeholder="https://www.snaptok.org/some-page"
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

        <TabsContent value="bulk" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Bulk submit sitemap URLs to Indexing API</CardTitle>
              <CardDescription>
                Fetches sitemap → dedupes → skips non-200 / robots-blocked / already-indexed → submits the rest.
                Google's daily quota is <strong>200 URLs/day</strong>. Indexing API is officially for JobPosting &amp; BroadcastEvent but works for other pages too.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <Label>Sitemap URL (used when URL list below is empty)</Label>
                  <Input value={bulkSitemap} onChange={(e) => setBulkSitemap(e.target.value)} placeholder="https://www.snaptok.org/sitemap.xml" />
                </div>
                <div>
                  <Label>Max URLs (≤200/day)</Label>
                  <Input type="number" min={1} max={200} value={bulkMax} onChange={(e) => setBulkMax(Number(e.target.value))} />
                </div>
                <div className="sm:col-span-3">
                  <Label>Or paste URLs (one per line — overrides sitemap)</Label>
                  <textarea
                    className="min-h-[100px] w-full rounded-md border bg-background p-2 text-sm"
                    value={bulkList}
                    onChange={(e) => setBulkList(e.target.value)}
                    placeholder="https://www.snaptok.org/page-1&#10;https://www.snaptok.org/page-2"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button onClick={runBulkSubmit} disabled={loadingBulk || !site}>
                  {loadingBulk ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                  Run
                </Button>
                {loadingBulk && (
                  <Button variant="outline" onClick={cancelBulk}>Stop</Button>
                )}
                <Button variant="outline" onClick={downloadCsv} disabled={bulkRows.length === 0}>
                  Download CSV
                </Button>
                {bulkProgress && (
                  <span className="ml-2 text-sm text-muted-foreground">
                    {bulkProgress.done} / {bulkProgress.total} processed
                  </span>
                )}
              </div>
              {bulkRows.length > 0 && (
                <div className="max-h-[500px] overflow-auto rounded border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>URL</TableHead>
                        <TableHead>HTTP</TableHead>
                        <TableHead>Index Status</TableHead>
                        <TableHead>Submitted</TableHead>
                        <TableHead>Notes</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bulkRows.map((r, i) => (
                        <TableRow key={i}>
                          <TableCell className="max-w-[280px] truncate text-xs">{r.url}</TableCell>
                          <TableCell>{r.httpStatus ?? "—"}</TableCell>
                          <TableCell className="text-xs">{r.indexStatus}</TableCell>
                          <TableCell>
                            <Badge variant={r.submitted === "Yes" ? "default" : "secondary"}>{r.submitted}</Badge>
                          </TableCell>
                          <TableCell className="text-xs">{r.notes}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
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