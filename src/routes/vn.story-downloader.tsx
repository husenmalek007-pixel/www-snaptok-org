import { createFileRoute } from "@tanstack/react-router";
import { LocaleSubPage } from "@/components/site/LocaleSubPage";
import { LOCALE_SUBPAGES } from "@/lib/locale-subpages";
import { localeSubPageHead } from "@/lib/locale-subpage-head";

const content = LOCALE_SUBPAGES["/vn/story-downloader"];

export const Route = createFileRoute("/vn/story-downloader")({
  head: () => localeSubPageHead(content),
  component: () => <LocaleSubPage content={content} />,
});
