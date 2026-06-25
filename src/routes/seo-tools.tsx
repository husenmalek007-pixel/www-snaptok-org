import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import * as React from "react";
import { Copy, Loader2, Link2, FileText, MessageSquare, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

import {
  generateAnchorTexts,
  generateArticleDraft,
  generateForumReply,
} from "@/lib/seo-outreach.functions";

export const Route = createFileRoute("/seo-tools")({
  ssr: false,
  component: SeoToolsPage,
  head: () => ({
    meta: [
      { title: "SEO Outreach & Backlink Generator — SnapTok Internal" },
      { name: "description", content: "Internal growth tooling for SnapTok backlink outreach." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function copy(text: string) {
  navigator.clipboard.writeText(text).then(
    () => toast.success("Copied to clipboard"),
    () => toast.error("Copy failed"),
  );
}

function SeoToolsPage() {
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
    return (
      <main className="container mx-auto max-w-4xl px-4 py-10">
        <p className="text-muted-foreground">Checking access…</p>
      </main>
    );
  }
  if (authState === "denied") {
    return (
      <main className="container mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-2xl font-bold">Restricted</h1>
        <p className="text-muted-foreground mt-2">
          This internal tool is only available to administrators. Please sign in with an admin account.
        </p>
      </main>
    );
  }

  return (
    <main className="container mx-auto max-w-4xl px-4 py-10">
      <header className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Sparkles className="size-4" /> Growth Hacking Module
        </div>
        <h1 className="text-3xl font-bold tracking-tight">SEO Outreach &amp; Backlink Generator</h1>
        <p className="text-muted-foreground mt-2">
          Generate anchor text variations, long-form articles, and forum replies that build authority for{" "}
          <span className="font-medium text-foreground">snaptok.org</span>.
        </p>
      </header>

      <Tabs defaultValue="anchors" className="w-full">
        <TabsList className="grid grid-cols-3 w-full h-auto">
          <TabsTrigger value="anchors" className="gap-2 py-2"><Link2 className="size-4" />Anchors</TabsTrigger>
          <TabsTrigger value="article" className="gap-2 py-2"><FileText className="size-4" />Article</TabsTrigger>
          <TabsTrigger value="forum" className="gap-2 py-2"><MessageSquare className="size-4" />Q&amp;A Reply</TabsTrigger>
        </TabsList>

        <TabsContent value="anchors" className="mt-6"><AnchorTool /></TabsContent>
        <TabsContent value="article" className="mt-6"><ArticleTool /></TabsContent>
        <TabsContent value="forum" className="mt-6"><ForumTool /></TabsContent>
      </Tabs>
    </main>
  );
}

/* ---------------- Anchor Text Tool ---------------- */

function AnchorTool() {
  const run = useServerFn(generateAnchorTexts);
  const [topic, setTopic] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim().length < 2) return;
    setLoading(true); setResult("");
    try {
      const r = await run({ data: { topic } });
      setResult(r.text);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Generation failed");
    } finally { setLoading(false); }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Competitor Anchor Text Generator</CardTitle>
        <CardDescription>5 natural anchor variations blending "Snaptok" with your topic.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="topic">Topic / context</Label>
            <Input
              id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. download TikTok videos without watermark"
              maxLength={200}
            />
          </div>
          <Button type="submit" disabled={loading || topic.trim().length < 2}>
            {loading ? <><Loader2 className="size-4 animate-spin" /> Generating…</> : "Generate anchors"}
          </Button>
        </form>

        {result && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <Label>Results</Label>
              <Button size="sm" variant="ghost" onClick={() => copy(result)}>
                <Copy className="size-4" /> Copy
              </Button>
            </div>
            <pre className="rounded-md border bg-muted/40 p-4 text-sm whitespace-pre-wrap font-sans">{result}</pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ---------------- Article Draft Tool ---------------- */

function ArticleTool() {
  const run = useServerFn(generateArticleDraft);
  const [topic, setTopic] = React.useState("");
  const [keyword, setKeyword] = React.useState("");
  const [platform, setPlatform] = React.useState<"medium" | "linkedin" | "devto">("medium");
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim().length < 3) return;
    setLoading(true); setResult("");
    try {
      const r = await run({ data: { topic, keyword, platform } });
      setResult(r.markdown);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Generation failed");
    } finally { setLoading(false); }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Web 2.0 / Medium Article Draft Engine</CardTitle>
        <CardDescription>
          ~800-word markdown post tuned for Medium, LinkedIn, or Dev.to with a single in-context snaptok.org backlink.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="art-topic">Article topic</Label>
              <Input id="art-topic" value={topic} onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. How creators repurpose TikTok content" maxLength={200} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="art-kw">Primary keyword (optional)</Label>
              <Input id="art-kw" value={keyword} onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. download tiktok no watermark" maxLength={120} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Platform</Label>
            <Select value={platform} onValueChange={(v) => setPlatform(v as typeof platform)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="medium">Medium (long-form essay)</SelectItem>
                <SelectItem value="linkedin">LinkedIn (thought leadership)</SelectItem>
                <SelectItem value="devto">Dev.to (technical tutorial)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" disabled={loading || topic.trim().length < 3}>
            {loading ? <><Loader2 className="size-4 animate-spin" /> Drafting…</> : "Generate article"}
          </Button>
        </form>

        {result && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <Label>Markdown draft</Label>
              <Button size="sm" variant="ghost" onClick={() => copy(result)}>
                <Copy className="size-4" /> Copy
              </Button>
            </div>
            <Textarea readOnly value={result} className="min-h-[420px] font-mono text-xs" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ---------------- Forum Reply Tool ---------------- */

function ForumTool() {
  const run = useServerFn(generateForumReply);
  const [question, setQuestion] = React.useState("");
  const [platform, setPlatform] = React.useState<"quora" | "reddit" | "forum">("quora");
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim().length < 10) return;
    setLoading(true); setResult("");
    try {
      const r = await run({ data: { question, platform } });
      setResult(r.reply);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Generation failed");
    } finally { setLoading(false); }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Forum / Quora / Reddit Auto-Responder</CardTitle>
        <CardDescription>
          Paste a question and get a value-first reply that mentions Snaptok only when genuinely relevant.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label>Platform</Label>
            <Select value={platform} onValueChange={(v) => setPlatform(v as typeof platform)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="quora">Quora</SelectItem>
                <SelectItem value="reddit">Reddit</SelectItem>
                <SelectItem value="forum">Generic forum</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="q">Question</Label>
            <Textarea id="q" value={question} onChange={(e) => setQuestion(e.target.value)}
              placeholder="Paste the Quora/Reddit question here…"
              className="min-h-[140px]" maxLength={2000} />
          </div>

          <Button type="submit" disabled={loading || question.trim().length < 10}>
            {loading ? <><Loader2 className="size-4 animate-spin" /> Writing…</> : "Generate reply"}
          </Button>
        </form>

        {result && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <Label>Reply</Label>
              <Button size="sm" variant="ghost" onClick={() => copy(result)}>
                <Copy className="size-4" /> Copy
              </Button>
            </div>
            <Textarea readOnly value={result} className="min-h-[260px] text-sm" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
