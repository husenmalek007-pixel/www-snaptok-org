import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Download, AlertCircle, Music, Image as ImageIcon, Video, ClipboardPaste } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitDownload } from "@/lib/downloads.functions";
import type { MediaInfo, DownloadLink } from "@/lib/extractors/types";
import { AdSlot, AD_SLOTS } from "./AdSlot";

interface Props {
  placeholder: string;
  ctaLabel?: string;
}

export function DownloaderForm({ placeholder, ctaLabel = "Download" }: Props) {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MediaInfo | null>(null);
  const [showAd, setShowAd] = useState(false);
  const call = useServerFn(submitDownload);

  async function onPaste() {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text.trim());
        setError(null);
      }
    } catch {
      setError("Clipboard access blocked. Paste the link manually.");
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;
    setStatus("loading");
    setError(null);
    setResult(null);
    setShowAd(true);
    try {
      const res = await call({ data: { url: trimmed } });
      setResult(res.media);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setStatus("idle");
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <form
        onSubmit={onSubmit}
        className="rounded-2xl border border-border/60 bg-card p-2 shadow-lg shadow-primary/5"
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
          <Button
            type="button"
            size="lg"
            variant="secondary"
            className="h-12 px-4"
            onClick={onPaste}
            aria-label="Paste from clipboard"
          >
            <ClipboardPaste className="h-4 w-4" />
            Paste
          </Button>
          <Button type="submit" size="lg" className="h-12 px-6" disabled={status === "loading"}>
            {status === "loading" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            {ctaLabel}
          </Button>
        </div>
      </form>

      {error && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {result && <ResultCard media={result} />}

      {showAd && (
        <div className="mt-6">
          <p className="mb-2 text-center text-[10px] uppercase tracking-wider text-muted-foreground">
            Advertisement
          </p>
          <AdSlot slot={AD_SLOTS.belowDownload} />
        </div>
      )}
    </div>
  );
}

function ResultCard({ media }: { media: MediaInfo }) {
  if (media.comingSoon) {
    return (
      <div className="mt-4 rounded-xl border border-border/60 bg-card p-5 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">Coming soon</p>
        <p className="mt-1">
          The {media.platform} extractor is being connected. Try a TikTok, Instagram, Facebook, X or Pinterest URL.
        </p>
      </div>
    );
  }
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-border/60 bg-card text-left">
      <div className="flex flex-col gap-4 p-4 sm:flex-row">
        {media.thumbnail && (
          <img
            src={media.thumbnail}
            alt={media.title ?? "social media post thumbnail"}
            loading="lazy"
            className="h-40 w-full rounded-lg object-cover sm:h-32 sm:w-32"
          />
        )}
        <div className="min-w-0 flex-1">
          {media.mock && (
            <p className="mb-2 inline-block rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-500">
              Demo mode — add RapidAPI key for live downloads
            </p>
          )}
          <h3 className="line-clamp-2 font-semibold">{media.title ?? "Untitled"}</h3>
          {media.author && <p className="mt-1 text-sm text-muted-foreground">{media.author}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            {media.downloads.map((d) => (
              <DownloadButton key={d.url} link={d} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DownloadButton({ link }: { link: DownloadLink }) {
  const Icon = link.type === "audio" ? Music : link.type === "image" ? ImageIcon : Video;
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      download
      className="inline-flex items-center gap-2 rounded-lg border border-border/60 bg-background px-3 py-2 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-accent"
    >
      <Icon className="h-4 w-4" />
      {link.label}
    </a>
  );
}