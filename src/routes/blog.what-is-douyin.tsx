import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/what-is-douyin";
const TITLE = "What Is Douyin? The Chinese TikTok Explained (2026)";
const DESC = "What is Douyin? A 2026 guide to China's original TikTok — what it is, how it differs from TikTok, who uses it, and how to download Douyin videos.";
const FAQS = [
  { q: "Is Douyin the same as TikTok?", a: "Same parent company (ByteDance), same look, but separate apps. Douyin runs only in mainland China; TikTok is the rest-of-world version." },
  { q: "Can I download the Douyin app outside China?", a: "It's available on regional app stores but most features (login, payments, livestream) require a Chinese phone number." },
  { q: "Can I watch Douyin without an account?", a: "Yes via douyin.com on the web, or by pasting the video URL into a downloader like SnapTok." },
  { q: "How is Douyin different from TikTok?", a: "Longer videos, in-app shopping, food delivery, hotel booking, and stricter content moderation. The algorithm is also tuned for Chinese users." },
];

export const Route = createFileRoute("/blog/what-is-douyin")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, faqs: FAQS,
    articleHeadline: "What is Douyin",
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "What is Douyin", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "What is Douyin" }]}
      h1="What is Douyin? The original Chinese TikTok"
      intro="Douyin (抖音) is the Chinese sister app of TikTok — same parent company, totally different ecosystem. Here's what it is, how it works, and how to download Douyin videos outside China."
      sections={[
        { h2: "Quick facts", list: [
          "Launched 2016 in China by ByteDance",
          "700M+ daily active users",
          "TikTok was built as the international version of Douyin",
          "Two separate apps with different content, accounts and features",
        ] },
        { h2: "What makes Douyin unique", body: <p>Douyin is a full lifestyle super-app: video feed plus e-commerce, food delivery, hotel booking, travel and livestream shopping. A creator can sell directly from a video — something TikTok Shop only recently copied.</p> },
        { h2: "Can you use Douyin outside China?", body: <p>The app is downloadable but most features are gated behind a Chinese phone number and ID. The web version (douyin.com) is browsable from anywhere. To save Douyin videos without an account, use a <a href="/douyin-downloader" className="text-primary underline">Douyin downloader</a>.</p> },
        { h2: "Douyin vs TikTok", body: <p>Same UI, different worlds. See our full <a href="/blog/douyin-vs-tiktok" className="text-primary underline">Douyin vs TikTok breakdown</a> for the differences in algorithm, content rules and monetization.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/blog/douyin-vs-tiktok", label: "Douyin vs TikTok — the differences" },
        { to: "/douyin-downloader", label: "Douyin video downloader" },
      ]}
    />
  );
}
