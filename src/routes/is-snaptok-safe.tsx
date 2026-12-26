import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/is-snaptok-safe";
const TITLE = "Is SnapTok Safe? Security, Privacy & Trust (2026)";
const DESC = "Is SnapTok safe to use? SnapTok runs over HTTPS, does not store your videos, does not require accounts, and only downloads public content. Full trust report.";
const FAQS = [
  { q: "Is SnapTok safe to use?", a: "Yes. SnapTok runs entirely over HTTPS, requires no signup or app install, does not store the videos you download, and only fetches public content from the source platforms." },
  { q: "Does SnapTok contain viruses or malware?", a: "No. SnapTok is a web app — there is nothing to install on your device, so there is no executable that could carry malware. Files downloaded through SnapTok are the original MP4 streams from TikTok, Instagram, etc." },
  { q: "Does SnapTok track me?", a: "SnapTok uses standard analytics to count visits. It does not require an account, and does not store the videos you download. It logs the links you submit together with a hashed IP address, which is also used to apply the limit of 20 links per 10 minutes. See the privacy policy." },
  { q: "Is SnapTok safe on iPhone and Android?", a: "Yes. SnapTok runs in your mobile browser. Apple's and Google's browser sandboxes protect your device from the page itself, and SnapTok never asks for camera, location or contact permissions." },
  { q: "Does SnapTok keep the videos I download?", a: "No. SnapTok proxies the original stream to your browser and discards it. We do not archive or re-host downloaded content." },
];

export const Route = createFileRoute("/is-snaptok-safe")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC,
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Is SnapTok safe?", url: URL },
    ],
    faqs: FAQS,
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Is SnapTok safe?" }]}
      h1="Is SnapTok safe? Security, privacy and trust"
      intro="Yes — SnapTok runs over HTTPS, requires no signup, does not store the videos you download, and only fetches publicly accessible content from the source platforms."
      sections={[
        { h2: "What SnapTok does not do", list: [
          "Does not require an account, email or app install",
          "Does not store the videos or files you download",
          "Logs submitted links with a hashed IP address, as described in the privacy policy",
          "Does not access private, age-gated or region-locked content",
          "Does not run code on your device — it is a website",
        ] },
        { h2: "How SnapTok protects your data", list: [
          "HTTPS enforced on every page and asset",
          "Third-party scripts are Google services: Analytics, Tag Manager and Ads",
          "IP addresses are stored only as a hash",
          "Open privacy policy: see /privacy",
        ] },
        { h2: "Independent signals", list: [
          "Free, no premium tier — no incentive to upsell or pressure-buy",
          "No popup, redirect or interstitial ads",
          "Public DMCA policy and contact channel",
          "Multi-language support and a public editorial team",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/privacy", label: "Privacy policy" },
        { to: "/dmca", label: "DMCA / copyright policy" },
        { to: "/about", label: "About SnapTok" },
      ]}
    />
  );
}