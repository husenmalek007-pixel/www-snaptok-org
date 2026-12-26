import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/es/descargar-tiktok-sin-marca-agua";
const TITLE = "Descargar TikTok Sin Marca de Agua (2026) — HD Gratis";
const DESC = "Descarga TikTok sin marca de agua en HD MP4. Gratis, sin app, funciona en iPhone, Android y PC. Guía paso a paso en español.";
const STEPS = [
  { title: "Copia el enlace del TikTok", body: "Toca Compartir → Copiar enlace dentro de la app." },
  { title: "Pega en snaptok.org", body: "Abre snaptok.org en tu navegador y pega el enlace en la caja." },
  { title: "Descarga el MP4 limpio", body: "Elige HD sin marca y guarda — sin logo, sin @, sin recorte." },
];
const FAQS = [
  { q: "¿Por qué TikTok añade marca de agua?", a: "Para atribución y promoción. Por eso necesitas una herramienta externa para obtener el archivo limpio." },
  { q: "¿Se nota la diferencia de calidad?", a: "No. Es el mismo MP4 original que sirve TikTok, solo sin el overlay." },
  { q: "¿Es seguro?", a: "Sí. SnapTok no requiere login, no guarda los vídeos que descargas y no instala nada en tu dispositivo." },
  { q: "¿Funciona con videos privados?", a: "No. Solo videos públicos — los privados requieren autenticación de TikTok." },
];

export const Route = createFileRoute("/blog/es/descargar-tiktok-sin-marca-agua")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "Descargar TikTok sin marca de agua",
    breadcrumb: [
      { name: "Inicio", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Descargar TikTok sin marca de agua", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Inicio", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Descargar TikTok sin marca de agua" }]}
      h1="Cómo descargar TikTok sin marca de agua (2026)"
      intro="La marca de agua de TikTok arruina los reposts y las ediciones. Aquí tienes la forma gratuita más rápida de guardar cualquier TikTok limpio, en HD, desde cualquier dispositivo."
      sections={[
        { h2: "Método de 3 pasos", steps: STEPS },
        { h2: "Funciona en cualquier dispositivo", list: [
          "iPhone — Safari",
          "Android — Chrome",
          "Mac / Windows — cualquier navegador",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "Descargador de TikTok" },
        { to: "/es", label: "SnapTok en español" },
      ]}
    />
  );
}
