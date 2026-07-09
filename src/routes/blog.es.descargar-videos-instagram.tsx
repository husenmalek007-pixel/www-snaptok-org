import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/es/descargar-videos-instagram";
const TITLE = "Cómo Descargar Videos de Instagram (Reels, Stories, Posts) — 2026";
const DESC = "Descarga videos de Instagram, Reels, Stories y fotos en HD. Gratis, sin login, funciona en iPhone, Android y PC. Guía 2026 en español.";
const STEPS = [
  { title: "Copia el enlace del post", body: "Toca los tres puntos del video, Reel o Story y elige Copiar enlace." },
  { title: "Abre el descargador", body: "Visita snaptok.org/instagram-downloader o snaptok.org/reels-downloader." },
  { title: "Pega y descarga", body: "Pega el enlace y guarda el archivo MP4 o JPG en tu dispositivo." },
];
const FAQS = [
  { q: "¿Puedo descargar Reels?", a: "Sí. Usa el descargador de Reels — devuelve el MP4 original en HD." },
  { q: "¿Funciona con Stories?", a: "Sí, mientras sean públicas. Las cuentas privadas no son accesibles sin permiso." },
  { q: "¿Sabrá el creador que lo descargué?", a: "No. SnapTok obtiene el archivo desde URLs públicas, no desde tu cuenta de Instagram." },
  { q: "¿Cuenta carrusel?", a: "Sí — el descargador devuelve todas las imágenes/videos del carrusel." },
];

export const Route = createFileRoute("/blog/es/descargar-videos-instagram")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "Cómo descargar videos de Instagram",
    breadcrumb: [
      { name: "Inicio", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Descargar videos de Instagram", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Inicio", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Descargar videos de Instagram" }]}
      h1="Cómo descargar videos de Instagram (2026)"
      intro="Guarda Reels, Stories, videos y fotos de Instagram en HD sin instalar ninguna app. Funciona en iPhone, Android y computadora."
      sections={[
        { h2: "Método rápido (3 pasos)", steps: STEPS },
        { h2: "Qué puedes descargar", list: [
          "Reels — MP4 HD sin marca",
          "Videos del feed — MP4 original",
          "Stories — antes de que expiren a las 24h",
          "Fotos y carruseles — JPG en alta resolución",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/instagram-downloader", label: "Descargador de Instagram" },
        { to: "/reels-downloader", label: "Descargador de Reels" },
        { to: "/story-downloader", label: "Descargador de Stories" },
      ]}
    />
  );
}
