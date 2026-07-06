import { defineMcp } from "@lovable.dev/mcp-js";
import extractMediaTool from "./tools/extract-media";
import listPlatformsTool from "./tools/list-platforms";

export default defineMcp({
  name: "snaptok-mcp",
  title: "SnapTok",
  version: "0.1.0",
  instructions:
    "SnapTok tools. Use `list_platforms` to see which social platforms are supported, then call `extract_media` with a public post URL to get direct download links for video, audio, and images.",
  tools: [listPlatformsTool, extractMediaTool],
});