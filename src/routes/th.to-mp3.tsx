import { createFileRoute } from "@tanstack/react-router";
import { LocaleSubPage } from "@/components/site/LocaleSubPage";
import { LOCALE_SUBPAGES } from "@/lib/locale-subpages";
import { localeSubPageHead } from "@/lib/locale-subpage-head";

const content = LOCALE_SUBPAGES["/th/to-mp3"];

export const Route = createFileRoute("/th/to-mp3")({
  head: () => localeSubPageHead(content),
  component: () => <LocaleSubPage content={content} />,
});
