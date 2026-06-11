import type { PlatformSlug } from "@/lib/platforms";

export type DownloadType = "video" | "audio" | "image";

export interface DownloadLink {
  label: string;
  quality?: string;
  type: DownloadType;
  url: string;
  ext?: string;
}

export interface MediaInfo {
  platform: PlatformSlug;
  sourceUrl: string;
  title?: string;
  author?: string;
  thumbnail?: string;
  duration?: number;
  downloads: DownloadLink[];
  mock?: boolean;
  comingSoon?: boolean;
}

export interface Extractor {
  platform: PlatformSlug;
  matches: (url: string) => boolean;
  extract: (url: string) => Promise<MediaInfo>;
}

export class ExtractorError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}