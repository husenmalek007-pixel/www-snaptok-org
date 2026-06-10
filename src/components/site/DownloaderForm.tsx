import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Download, AlertCircle } from "lucide-react";

interface Props {
  placeholder: string;
  ctaLabel?: string;
}

export function DownloaderForm({ placeholder, ctaLabel = "Download" }: Props) {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "pending">("idle");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    setStatus("loading");
    setTimeout(() => setStatus("pending"), 700);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-2xl rounded-2xl border border-border/60 bg-card p-2 shadow-lg shadow-primary/5"
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={placeholder}
          className="h-12 flex-1 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
          inputMode="url"
          aria-label="Paste link to download"
        />
        <Button type="submit" size="lg" className="h-12 px-6" disabled={status === "loading"}>
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          {ctaLabel}
        </Button>
      </div>
      {status === "pending" && (
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-muted/60 p-3 text-sm text-muted-foreground">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Downloader is being connected to a live extractor. Sign in to be notified the moment it
            goes live for this platform.
          </p>
        </div>
      )}
    </form>
  );
}