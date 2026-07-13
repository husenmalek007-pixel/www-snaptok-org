import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/pt/baixar-stories-instagram";
const TITLE = "Como Baixar Stories do Instagram Anonimamente (2026)";
const DESC = "Salve stories do Instagram sem que o criador saiba. Grátis, sem app, funciona com contas públicas no iPhone, Android e PC.";
const STEPS = [
  { title: "Copie o @usuário ou o link", body: "No Instagram, abra o perfil e copie o @usuário ou a URL do story." },
  { title: "Abra snaptok.org/story-downloader", body: "Funciona em qualquer navegador — sem precisar fazer login no Instagram." },
  { title: "Cole e salve cada story", body: "Você verá todos os stories públicos ativos. Baixe fotos como JPG e vídeos como MP4." },
];
const FAQS = [
  { q: "O Instagram avisa o criador se eu ver ou baixar?", a: "Não. SnapTok busca os stories públicos sem marcar sua visualização." },
  { q: "Funciona com contas privadas?", a: "Não. Apenas contas públicas — as privadas são protegidas pela autenticação do Instagram." },
  { q: "Posso salvar stories antigos?", a: "Só os das últimas 24h estão disponíveis. Destaques podem ser baixados a qualquer momento." },
  { q: "É grátis e seguro?", a: "Sim. Sem cadastro, sem instalação, sem marca d'água." },
];

export const Route = createFileRoute("/blog/pt/baixar-stories-instagram")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "Como baixar stories do Instagram anonimamente",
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
      h1="Como baixar stories do Instagram anonimamente (2026)"
      intro="O Instagram avisa o criador quando você vê o story pela sua conta. Com SnapTok, você pode salvá-los sem deixar rastro — direto no navegador."
      sections={[
        { h2: "Método em 3 passos", steps: STEPS },
        { h2: "O que você pode baixar", list: [
          "Stories ativos (últimas 24h)",
          "Destaques permanentes do perfil",
          "Fotos como JPG e vídeos como MP4",
          "Qualquer conta pública, sem login",
        ] },
        { h2: "Anônimo de verdade", body: <p>Como a requisição sai do SnapTok, sua conta não aparece na lista de visualizações. Não pedimos login e não guardamos seu IP.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/story-downloader", label: "Baixador de Stories" },
        { to: "/blog/pt/baixar-video-tiktok", label: "Baixar vídeo do TikTok" },
      ]}
    />
  );
}