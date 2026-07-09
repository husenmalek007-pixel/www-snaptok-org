import { ContentPage, buildContentHead } from "./ContentPage";
import type { DevicePageData } from "@/lib/device-pages";

const BASE = "https://www.snaptok.org";

export function buildDevicePageHead(d: DevicePageData) {
  const url = `${BASE}/${d.slug}`;
  return buildContentHead({
    url,
    title: d.title,
    description: d.description,
    breadcrumb: [
      { name: "Home", url: `${BASE}/` },
      { name: `${d.platform} Downloader`, url: `${BASE}${d.toolPath}` },
      { name: `${d.platform} Downloader for ${d.device}`, url },
    ],
    steps: d.steps,
    faqs: d.faqs,
  });
}

export function DevicePageView({ d }: { d: DevicePageData }) {
  return (
    <ContentPage
      breadcrumb={[
        { label: "Home", to: "/" },
        { label: `${d.platform} Downloader`, to: d.toolPath },
        { label: `For ${d.device}` },
      ]}
      h1={`${d.platform} Downloader for ${d.device}`}
      intro={d.intro}
      showDownloader
      downloaderPlaceholder={`Paste a ${d.platform} link`}
      sections={[
        { h2: `How to download ${d.platform} on ${d.device}`, steps: d.steps },
        {
          h2: `${d.platform} on ${d.device}: what's different`,
          body: <p>{d.quirks}</p>,
        },
        { h2: `Why use SnapTok on ${d.device}`, list: [
          `No app install required — works in your default ${d.device} browser`,
          `HD MP4 without the ${d.platform} watermark`,
          `No signup, no daily limit, free forever`,
          `Saves directly to your ${d.device === "iPhone" ? "Files app or Camera Roll" : d.device === "Android" ? "Downloads folder and Gallery" : "Downloads folder"}`,
        ] },
        {
          h2: `Troubleshooting ${d.platform} downloads on ${d.device}`,
          body: (
            <dl className="space-y-4">
              {d.troubleshooting.map((t) => (
                <div key={t.issue}>
                  <dt className="font-semibold text-foreground">{t.issue}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{t.fix}</dd>
                </div>
              ))}
            </dl>
          ),
        },
      ]}
      faqs={d.faqs}
      relatedLinks={[
        { to: d.toolPath, label: `Main ${d.platform} Downloader` },
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
        { to: "/instagram-downloader", label: "Instagram Downloader" },
        { to: "/bulk-video-downloader", label: "Bulk Video Downloader" },
      ]}
    />
  );
}