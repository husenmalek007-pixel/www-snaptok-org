import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/pt/baixar-stories-instagram";
const TITLE = "O SnapTok Baixa Stories do Instagram? Ainda Não";
const DESC = "O SnapTok ainda não oferece suporte a stories do Instagram.";

const FAQS = [
  { q: "O SnapTok baixa stories do Instagram?", a: "Não. Stories do Instagram ainda não são suportados." },
  { q: "E os destaques?", a: "Também não. São stories salvos e ainda não são suportados." },
];

export const Route = createFileRoute("/blog/pt/baixar-stories-instagram")({
  head: () =>
    buildContentHead({
      url: URL,
      title: TITLE,
      description: DESC,
      articleHeadline: TITLE,
      faqs: FAQS,
      breadcrumb: [
        { name: "Início", url: "https://www.snaptok.org/" },
        { name: "Blog", url: "https://www.snaptok.org/blog" },
        { name: "Baixar stories Instagram", url: URL },
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Início", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Baixar stories Instagram" }]}
      h1="O SnapTok baixa stories do Instagram?"
      intro="Não. O SnapTok ainda não oferece suporte a stories do Instagram."
      sections={[
        { h2: "O que isso significa", body: <p>Por enquanto, o SnapTok não consegue ver nem baixar stories ou destaques do Instagram. Esta página será atualizada se isso mudar.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/blog/pt/baixar-video-tiktok", label: "Baixar vídeo do TikTok" },
      ]}
    />
  );
}
