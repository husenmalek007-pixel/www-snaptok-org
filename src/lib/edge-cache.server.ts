import { setResponseHeader } from "@tanstack/react-start/server";

export function setEdgeCache(cacheControl: string) {
  setResponseHeader("Cache-Control", cacheControl);
}
