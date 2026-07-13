import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/es/descargar-historias-instagram";
const TITLE = "Cómo Descargar Historias de Instagram Anónimamente (2026)";
const DESC = "Guarda historias de Instagram sin que el creador lo sepa. Gratis, sin app, funciona con cuentas públicas en iPhone, Android y PC.";
const STEPS = [
  { title: "Copia el nombre de usuario o el enlace", body: "En Instagram abre el perfil y copia el @usuario o la URL de la historia." },
  { title: "Abre snaptok.org/story-downloader", body: "Funciona en cualquier navegador — no necesitas iniciar sesión en Instagram." },
  { title: "Pega y guarda cada historia", body: "Verás todas las historias públicas activas. Descarga fotos como JPG y videos como MP4." },
];
const FAQS = [
  { q: "¿Instagram avisa al creador si veo o descargo?", a: "No. SnapTok obtiene las historias públicas sin marcar tu vista." },
  { q: "¿Funciona con cuentas privadas?", a: "No. Solo cuentas públicas — las privadas están protegidas por la autenticación de Instagram." },
  { q: "¿Puedo guardar historias antiguas?", a: "Solo las últimas 24 h están disponibles. Highlights sí se pueden descargar en cualquier momento." },
  { q: "¿Es gratis y seguro?", a: "Sí. Sin registro, sin instalación, sin marca de agua." },
];

export const Route = createFileRoute("/blog/es/descargar-historias-instagram")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "Cómo descargar historias de Instagram anónimamente",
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
      h1="Cómo descargar historias de Instagram anónimamente (2026)"
      intro="Instagram avisa al creador cuando ves su historia desde tu cuenta. Con SnapTok puedes guardarlas sin dejar rastro — todo desde el navegador."
      sections={[
        { h2: "Método en 3 pasos", steps: STEPS },
        { h2: "Qué puedes descargar", list: [
          "Historias activas (últimas 24 horas)",
          "Highlights permanentes del perfil",
          "Fotos como JPG y videos como MP4",
          "Cualquier cuenta pública, sin iniciar sesión",
        ] },
        { h2: "Anónimo de verdad", body: <p>Como la petición sale desde SnapTok, tu cuenta no aparece en la lista de vistas del creador. No requerimos login ni guardamos tu IP.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/story-downloader", label: "Descargador de Stories" },
        { to: "/blog/es/descargar-videos-instagram", label: "Descargar videos de Instagram" },
      ]}
    />
  );
}