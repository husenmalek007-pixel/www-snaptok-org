import { useState, useRef, useEffect, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Download, AlertCircle, Music, Image as ImageIcon, Video, ClipboardPaste, X } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitDownload } from "@/lib/downloads.functions";
import type { MediaInfo, DownloadLink } from "@/lib/extractors/types";
import { AdSlot, AD_SLOTS } from "./AdSlot";

function isIOSDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  if (/iPad|iPhone|iPod/.test(ua)) return true;
  // iPadOS 13+ reports as Mac with touch
  return ua.includes("Mac") && typeof document !== "undefined" && "ontouchend" in document;
}

function IOSDownloadTip() {
  return (
    <div
      role="note"
      className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
    >
      <p className="font-semibold">📱 iPhone or iPad? Save in 3 quick steps:</p>
      <ol className="mt-2 list-decimal space-y-1 pl-5">
        <li>Tap <strong>Download HD</strong> — the video opens in a new Safari tab.</li>
        <li><strong>Tap and hold</strong> on the video for ~1 second.</li>
        <li>Choose <strong>Save to Photos</strong> (or <strong>Download Linked File</strong>).</li>
      </ol>
      <p className="mt-2 text-xs text-amber-800/80">
        Safari on iOS ignores direct downloads for security reasons — this is the official Apple workaround.
      </p>
    </div>
  );
}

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
  const inputRef = useRef<HTMLInputElement>(null);
  const [isIOS, setIsIOS] = useState(false);
  useEffect(() => {
    if (isIOSDevice()) setIsIOS(true);
  }, []);

  async function onPaste() {
    setError(null);
    if (url) {
      setUrl("");
      inputRef.current?.focus();
      return;
    }
    try {
      if (navigator.clipboard?.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          setUrl(text.trim());
          return;
        }
      }
      throw new Error("no clipboard");
    } catch {
      // Fallback: focus the input so the user can press Ctrl/Cmd+V
      inputRef.current?.focus();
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
            ref={inputRef}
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
            aria-label={url ? "Clear input" : "Paste from clipboard"}
          >
            {url ? <X className="h-4 w-4" /> : <ClipboardPaste className="h-4 w-4" />}
            {url ? "Clear" : "Paste"}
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

      {result && isIOS && !result.comingSoon && <IOSDownloadTip />}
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
          <h2 className="line-clamp-2 font-semibold">{media.title ?? "Untitled"}</h2>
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
  const [busy, setBusy] = useState(false);

  async function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!isIOSDevice()) return; // default browser behaviour everywhere else
    e.preventDefault();
    if (busy) return;
    // iOS Safari blocks window.open() unless it runs synchronously inside a
    // user gesture. Open the tab FIRST, then decide what to load into it —
    // this guarantees the "new window + download prompt" flow the user wants.
    const win = window.open("about:blank", "_blank", "noopener,noreferrer");
    setBusy(true);
    const ext = link.type === "audio" ? "mp3" : link.type === "image" ? "jpg" : "mp4";
    const filename = `snaptok-${Date.now()}.${ext}`;
    try {
      const res = await fetch(link.url, { mode: "cors" });
      if (!res.ok) throw new Error("fetch failed");
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      // Navigate the pre-opened tab to the blob. iOS Safari renders the
      // media there and shows its native share/download sheet on long-press
      // (or via the toolbar's download button on iOS 17+).
      if (win) {
        win.location.href = blobUrl;
      } else {
        // Popup was blocked — fall back to a same-tab download attribute click.
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
      setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
    } catch {
      // CORS or network blocked — send the pre-opened tab straight to the
      // source URL so the user can long-press → "Save to Photos" / "Download
      // Linked File". Same fallback if the popup was never granted.
      if (win) win.location.href = link.url;
      else window.open(link.url, "_blank", "noopener,noreferrer");
    } finally {
      setBusy(false);
    }
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      download
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-lg border border-border/60 bg-background px-3 py-2 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-accent"
    >
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Icon className="h-4 w-4" />}
      {busy ? "Preparing…" : link.label}
    </a>
  );
}