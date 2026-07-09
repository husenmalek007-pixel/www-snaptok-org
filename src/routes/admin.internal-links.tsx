import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import { Loader2, Link2, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { analyzeInternalLinks, type PageAnalysis } from "@/lib/internal-link-analyzer";

export const Route = createFileRoute("/admin/internal-links")({
  ssr: false,
  component: Page,
  head: () => ({
    meta: [
      { title: "Internal Link Analyzer — Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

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
    return <div className="p-8"><h1 className="text-2xl font-bold">Admin access required</h1></div>;
  return <Analyzer />;
}

function Analyzer() {
  const analyses = React.useMemo(() => analyzeInternalLinks(), []);
  const [selected, setSelected] = React.useState<PageAnalysis>(analyses[0]);

  const totalOpps = analyses.reduce((s, a) => s + a.totalOpportunities, 0);

  const downloadCsv = () => {
    const rows = [["target_path", "target_name", "should_link_from", "mentions", "matched_terms"]];
    for (const a of analyses) {
      for (const s of a.suggestions) {
        rows.push([a.target.path, a.target.name, s.fromPath, String(s.mentions), s.matchedTerms.join("|")]);
      }
    }
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `internal-link-opportunities-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="mx-auto grid max-w-7xl gap-6 p-6 lg:grid-cols-[320px_1fr]">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Internal Links</h1>
          <Button variant="outline" size="sm" onClick={downloadCsv}>
            <Download className="mr-2 h-4 w-4" /> CSV
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {totalOpps} link opportunities across {analyses.length} downloader pages.
        </p>
        <div className="max-h-[70vh] space-y-1 overflow-y-auto rounded-md border p-2">
          {analyses.map((a) => (
            <button
              key={a.target.path}
              onClick={() => setSelected(a)}
              className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-sm hover:bg-muted ${
                selected?.target.path === a.target.path ? "bg-muted" : ""
              }`}
            >
              <span className="truncate">{a.target.shortName}</span>
              <Badge variant={a.totalOpportunities > 5 ? "destructive" : "secondary"}>
                {a.totalOpportunities}
              </Badge>
            </button>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Link2 className="h-4 w-4" />
            Pages that should link to{" "}
            <Link to={selected.target.path} className="font-mono text-primary underline">
              {selected.target.path}
            </Link>
          </CardTitle>
          <CardDescription>
            Pages whose copy already mentions "{selected.target.brand}" but don't yet link here.
            Higher mentions = stronger signal.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Source page</TableHead>
                <TableHead className="text-right">Mentions</TableHead>
                <TableHead>Matched terms</TableHead>
                <TableHead>Suggested anchor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {selected.suggestions.map((s) => (
                <TableRow key={s.fromPath}>
                  <TableCell className="font-mono text-xs">
                    <Link to={s.fromPath} className="text-primary hover:underline">
                      {s.fromPath}
                    </Link>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={s.mentions >= 3 ? "destructive" : "secondary"}>{s.mentions}</Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {s.matchedTerms.join(", ")}
                  </TableCell>
                  <TableCell className="text-xs">{selected.target.shortName} downloader</TableCell>
                </TableRow>
              ))}
              {!selected.suggestions.length && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground">
                    No missing internal links detected for this page — good coverage.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}