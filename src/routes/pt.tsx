import { createFileRoute } from "@tanstack/react-router";
import { LocaleLanding } from "@/components/site/LocaleLanding";
import { LOCALES } from "@/lib/locales";
import { localeHead } from "@/lib/locale-head";

const content = LOCALES.pt;

export const Route = createFileRoute("/pt")({
  head: () => localeHead(content),
  component: () => <LocaleLanding content={content} />,
});