import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

export default defineTool({
  name: "list_platforms",
  title: "List supported platforms",
  description:
    "Lists every platform SnapTok can download from, with slug, brand name, tagline and canonical page path.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async () => {
    const { AVAILABLE_PLATFORMS } = await import("@/lib/platforms");
    const items = AVAILABLE_PLATFORMS.map((p) => ({
      slug: p.slug,
      brand: p.brand,
      name: p.name,
      path: p.path,
      tagline: p.tagline,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(items, null, 2) }],
      structuredContent: { platforms: items },
    };
  },
});

// keep z referenced so TS import isn't dropped by unused-import lints if added later
void z;