import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/es/descargar-videos-tiktok";
const TITLE = "Cómo Descargar Videos de TikTok Gratis (Guía 2026)";
const DESC = "Descarga videos de TikTok en HD MP4 sin marca de agua. Gratis, sin app, funciona en iPhone, Android y PC. Guía paso a paso 2026.";
const STEPS = [
  { title: "Copia el enlace del video", body: "Abre el video en TikTok, toca Compartir → Copiar enlace. En PC, copia la URL del navegador." },
  { title: "Abre snaptok.org en cualquier navegador", body: "Funciona en Safari, Chrome, Firefox y Edge — sin instalar nada." },
  { title: "Pega y descarga en HD", body: "Pega el enlace, elige HD MP4 sin marca de agua y guarda el archivo limpio." },
];
const FAQS = [
  { q: "¿Es gratis?", a: "Sí. SnapTok es 100% gratuito, sin límite diario y sin necesidad de registro." },
  { q: "¿Funciona sin marca de agua?", a: "Sí. Obtienes el archivo MP4 original desde el CDN de TikTok, sin el logo ni el @ del creador." },
  { q: "¿Es legal descargar videos de TikTok?", a: "Sí para uso personal. Reutilizar sin crédito puede violar los derechos del creador." },
  { q: "¿Funciona en iPhone?", a: "Sí. Safari guarda el video en Fotos o Archivos." },
];

export const Route = createFileRoute("/blog/es/descargar-videos-tiktok")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "Cómo descargar videos de TikTok",
    breadcrumb: [
      { name: "Inicio", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Descargar videos de TikTok", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Inicio", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Descargar videos de TikTok" }]}
      h1="Cómo descargar videos de TikTok gratis (2026)"
      intro="¿Quieres guardar videos de TikTok sin la marca de agua? Esta es la forma más rápida y gratuita en 2026 — funciona en cualquier dispositivo, sin app."
      sections={[
        { h2: "Método en 3 pasos", steps: STEPS },
        { h2: "Por qué la app oficial añade marca de agua", body: <p>Cuando usas Guardar video dentro de TikTok, la app re-codifica el archivo e incrusta el logo. SnapTok evita esto descargando el stream original del CDN — el mismo archivo que TikTok sirve antes de aplicar la marca.</p> },
        { h2: "Compatible con todos los dispositivos", list: [
          "iPhone — Safari, guarda en Fotos o Archivos",
          "Android — Chrome, guarda en Galería",
          "Mac y Windows — cualquier navegador",
          "iPad — Safari, calidad HD completa",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "Abrir el descargador de TikTok" },
        { to: "/blog/es/descargar-tiktok-sin-marca-agua", label: "Descargar TikTok sin marca de agua" },
      ]}
    />
  );
}
