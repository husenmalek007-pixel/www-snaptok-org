import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/pt/baixar-video-tiktok";
const TITLE = "Como Baixar Vídeo do TikTok Sem Marca d'Água (Guia 2026)";
const DESC = "Baixe vídeos do TikTok em HD MP4 sem marca d'água. Grátis, sem app, funciona em iPhone, Android e PC. Guia passo a passo em português.";
const STEPS = [
  { title: "Copie o link do vídeo", body: "Abra o TikTok, toque em Compartilhar → Copiar link. No PC, copie a URL do navegador." },
  { title: "Abra snaptok.org", body: "Funciona em Safari, Chrome, Firefox e Edge — sem instalar nada." },
  { title: "Cole e baixe em HD", body: "Cole o link, escolha HD MP4 sem marca, e salve o arquivo limpo." },
];
const FAQS = [
  { q: "É grátis?", a: "Sim. 100% gratuito e sem cadastro." },
  { q: "Funciona sem marca d'água?", a: "Sim. Você recebe o MP4 original do CDN do TikTok, sem logo nem @ do criador." },
  { q: "É seguro?", a: "Sim. SnapTok não requer login, não guarda os vídeos que você baixa e não instala nada." },
  { q: "Funciona no iPhone?", a: "Sim. O Safari salva o vídeo em Fotos ou Arquivos." },
];

export const Route = createFileRoute("/blog/pt/baixar-video-tiktok")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "Como baixar vídeo do TikTok",
    breadcrumb: [
      { name: "Início", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Baixar vídeo do TikTok", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Início", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Baixar vídeo do TikTok" }]}
      h1="Como baixar vídeo do TikTok sem marca d'água (2026)"
      intro="Quer salvar vídeos do TikTok sem o logo? Este é o jeito mais rápido e gratuito em 2026 — funciona em qualquer dispositivo, sem app."
      sections={[
        { h2: "Método em 3 passos", steps: STEPS },
        { h2: "Por que o app oficial adiciona marca d'água", body: <p>O botão Salvar vídeo do TikTok re-codifica o arquivo e cola o logo nele. SnapTok evita isso baixando o stream original do CDN — o mesmo arquivo que o TikTok serve antes da marca ser aplicada.</p> },
        { h2: "Compatível com todos os dispositivos", list: [
          "iPhone — Safari, salva em Fotos",
          "Android — Chrome, salva na Galeria",
          "Mac e Windows — qualquer navegador",
          "iPad — Safari, HD completo",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "Baixador de TikTok" },
        { to: "/pt", label: "SnapTok em português" },
      ]}
    />
  );
}
