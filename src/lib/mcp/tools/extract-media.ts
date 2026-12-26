import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

export default defineTool({
  name: "extract_media",
  title: "Extract downloadable media from a URL",
  description:
    "Given a public social media URL (TikTok, Instagram, Facebook, X/Twitter, Pinterest, Reddit, and more), returns direct downloadable video/audio/image links plus title, author, thumbnail, and duration. YouTube, Twitch, Vimeo, Dailymotion, SoundCloud and Instagram Stories are not supported yet.",
  inputSchema: {
    url: z
      .string()
      .url()
      .describe("Public URL of the post/video/audio to extract (must be http(s))."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: true },
  handler: async ({ url }) => {
    const { runExtractor, detectPlatform } = await import(
      "@/lib/extractors/index.server"
    );
    const platform = detectPlatform(url);
    if (!platform) {
      return {
        content: [{ type: "text", text: "Not a valid http(s) URL." }],
        isError: true,
      };
    }
    try {
      const media = await runExtractor(url);
      return {
        content: [{ type: "text", text: JSON.stringify(media, null, 2) }],
        structuredContent: { media },
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Extraction failed.";
      return { content: [{ type: "text", text: message }], isError: true };
    }
  },
});