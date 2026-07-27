import { createFileRoute } from "@tanstack/react-router";
import { LocaleLanding } from "@/components/site/LocaleLanding";
import { LOCALES } from "@/lib/locales";
import { localeHead } from "@/lib/locale-head";

const content = LOCALES.th;

export const Route = createFileRoute("/th/")({
  head: () => localeHead(content),
  component: () => <LocaleLanding content={content} />,
});