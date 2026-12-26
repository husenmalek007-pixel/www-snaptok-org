import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/es/descargar-historias-instagram";
const TITLE = "¿SnapTok Descarga Historias de Instagram? Aún No";
const DESC = "SnapTok todavía no es compatible con las historias de Instagram.";

const FAQS = [
  { q: "¿SnapTok puede descargar historias de Instagram?", a: "No. Las historias de Instagram todavía no son compatibles." },
  { q: "¿Y los Highlights?", a: "Tampoco. Son historias guardadas y todavía no son compatibles." },
];

export const Route = createFileRoute("/blog/es/descargar-historias-instagram")({
  head: () =>
    buildContentHead({
      url: URL,
      title: TITLE,
      description: DESC,
      articleHeadline: TITLE,
      faqs: FAQS,
      breadcrumb: [
        { name: "Inicio", url: "https://www.snaptok.org/" },
        { name: "Blog", url: "https://www.snaptok.org/blog" },
        { name: "Descargar historias Instagram", url: URL },
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Inicio", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Descargar historias Instagram" }]}
      h1="¿SnapTok puede descargar historias de Instagram?"
      intro="No. SnapTok todavía no es compatible con las historias de Instagram."
      sections={[
        { h2: "Qué significa", body: <p>Por ahora SnapTok no puede ver ni descargar historias ni Highlights de Instagram. Actualizaremos esta página si eso cambia.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/blog/es/descargar-videos-instagram", label: "Descargar videos de Instagram" },
      ]}
    />
  );
}
