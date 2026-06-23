export interface LocaleContent {
  code: "es" | "id" | "pt";
  path: string;
  htmlLang: string;
  badge: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  placeholder: string;
  ctaLabel: string;
  trustHeading: string;
  trustStats: { value: string; label: string }[];
  platformsHeading: string;
  platforms: { name: string; tagline: string; path: string }[];
  featuresHeading: string;
  features: { title: string; body: string }[];
  stepsHeading: string;
  steps: { title: string; body: string }[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
}

export const LOCALES: Record<"es" | "id" | "pt", LocaleContent> = {
  es: {
    code: "es",
    path: "/es",
    htmlLang: "es",
    badge: "Descargador gratis #1 sin marca de agua",
    title: "Descargar videos de TikTok sin marca de agua HD | SnapTok",
    description:
      "Descargar videos de TikTok sin marca de agua gratis. Bajar videos de TikTok en HD MP4, quitar marca de agua, convertidor de TikTok a MP3 — mejor alternativa a ssstiktok y snaptik. Sin app, sin registro.",
    h1: "Descargar videos de TikTok sin marca de agua — HD MP4",
    subtitle:
      "Descargador online gratis para TikTok, Instagram Reels, Facebook, X (Twitter) y Pinterest. Pega cualquier enlace y guarda vídeos MP4 o fotos en segundos.",
    placeholder: "Pega el enlace de TikTok, Instagram, Facebook, X o Pinterest",
    ctaLabel: "Descargar",
    platformsHeading: "Elige una plataforma",
    platforms: [
      { name: "TikTok", tagline: "Descarga vídeos de TikTok sin marca de agua.", path: "/tiktok-downloader" },
      { name: "Instagram", tagline: "Guarda Reels, fotos e IGTV en HD.", path: "/instagram-downloader" },
      { name: "Facebook", tagline: "Descarga vídeos y Reels de Facebook.", path: "/facebook-video-downloader" },
      { name: "X / Twitter", tagline: "Descarga vídeos y GIFs de X.", path: "/twitter-video-downloader" },
      { name: "Pinterest", tagline: "Guarda Pines y vídeos de Pinterest.", path: "/pinterest-downloader" },
      { name: "TikTok MP3", tagline: "Convierte vídeos de TikTok a MP3.", path: "/tiktok-to-mp3" },
    ],
    featuresHeading: "¿Por qué usar SnapTok?",
    features: [
      { title: "HD sin marca de agua", body: "Guarda vídeos de TikTok en MP4 HD sin el logo de TikTok." },
      { title: "Audio MP3", body: "Extrae solo el audio de cualquier vídeo como MP3 limpio." },
      { title: "Cualquier dispositivo", body: "Funciona en iPhone, Android, Mac y Windows — sin app." },
      { title: "Gratis e ilimitado", body: "Sin límites diarios, sin cuenta, sin email." },
    ],
    stepsHeading: "Cómo descargar un vídeo",
    steps: [
      { title: "Copia el enlace", body: "Abre TikTok, toca Compartir y elige Copiar enlace." },
      { title: "Pega el enlace", body: "Pega la URL en el cuadro de arriba." },
      { title: "Descarga HD", body: "Haz clic en Descargar y guarda el archivo MP4 sin marca de agua." },
    ],
    faqHeading: "Preguntas frecuentes",
    faqs: [
      { q: "¿Es gratis el descargador de TikTok?", a: "Sí, SnapTok es 100% gratis sin registro ni límites." },
      { q: "¿Los vídeos tienen marca de agua?", a: "No. Las descargas se guardan en MP4 HD sin la marca de agua." },
      { q: "¿Funciona en iPhone?", a: "Sí. Usa Safari, pega el enlace y guarda el archivo en Archivos o Fotos." },
      { q: "¿Puedo descargar vídeos privados?", a: "No. Solo se admiten vídeos públicos." },
    ],
  },
  id: {
    code: "id",
    path: "/id",
    htmlLang: "id",
    badge: "Pengunduh TikTok gratis #1 tanpa watermark",
    title: "Download Video TikTok Tanpa Watermark — HD Gratis | SnapTok",
    description:
      "Download video TikTok tanpa watermark gratis. Unduh video TikTok, Instagram Reels, Facebook, X (Twitter) dan Pinterest dalam HD MP4 — tanpa aplikasi, tanpa daftar.",
    h1: "Download Video TikTok — HD Tanpa Watermark",
    subtitle:
      "Pengunduh online gratis untuk TikTok, Instagram Reels, Facebook, X (Twitter) dan Pinterest. Tempel link dan simpan video MP4 HD atau foto dalam hitungan detik.",
    placeholder: "Tempel link TikTok, Instagram, Facebook, X atau Pinterest",
    ctaLabel: "Unduh",
    platformsHeading: "Pilih platform",
    platforms: [
      { name: "TikTok", tagline: "Unduh video TikTok tanpa watermark.", path: "/tiktok-downloader" },
      { name: "Instagram", tagline: "Simpan Reels, foto dan IGTV dalam HD.", path: "/instagram-downloader" },
      { name: "Facebook", tagline: "Unduh video dan Reels Facebook.", path: "/facebook-video-downloader" },
      { name: "X / Twitter", tagline: "Unduh video dan GIF dari X.", path: "/twitter-video-downloader" },
      { name: "Pinterest", tagline: "Simpan Pin dan video Pinterest.", path: "/pinterest-downloader" },
      { name: "TikTok MP3", tagline: "Konversi video TikTok ke MP3.", path: "/tiktok-to-mp3" },
    ],
    featuresHeading: "Mengapa pakai SnapTok?",
    features: [
      { title: "HD tanpa watermark", body: "Simpan video TikTok dalam MP4 HD tanpa logo TikTok." },
      { title: "Audio MP3", body: "Ekstrak audio dari video TikTok sebagai file MP3 bersih." },
      { title: "Semua perangkat", body: "Bekerja di iPhone, Android, Mac dan Windows — tanpa aplikasi." },
      { title: "Gratis tanpa batas", body: "Tanpa batas harian, tanpa akun, tanpa email." },
    ],
    stepsHeading: "Cara unduh video",
    steps: [
      { title: "Salin link", body: "Buka TikTok, ketuk Bagikan dan pilih Salin Link." },
      { title: "Tempel link", body: "Tempel URL ke kotak di atas halaman ini." },
      { title: "Unduh HD", body: "Klik Unduh dan simpan MP4 tanpa watermark." },
    ],
    faqHeading: "Pertanyaan yang sering diajukan",
    faqs: [
      { q: "Apakah pengunduh TikTok gratis?", a: "Ya. SnapTok 100% gratis tanpa daftar dan tanpa batas." },
      { q: "Apakah ada watermark?", a: "Tidak. Unduhan disimpan sebagai MP4 HD tanpa watermark." },
      { q: "Apakah berfungsi di iPhone?", a: "Ya. Gunakan Safari, tempel link dan simpan file ke Files atau Foto." },
      { q: "Bisa download video pribadi?", a: "Tidak. Hanya video publik yang didukung." },
    ],
  },
  pt: {
    code: "pt",
    path: "/pt",
    htmlLang: "pt",
    badge: "Downloader TikTok grátis #1 sem marca d'água",
    title: "Baixar vídeo do TikTok sem marca d'água HD grátis | SnapTok",
    description:
      "Baixar vídeo do TikTok sem marca d'água grátis. Baixar vídeo tik tok em HD MP4, converter TikTok em MP3 — melhor alternativa a ssstiktok e snaptik. Sem app, sem cadastro.",
    h1: "Baixar TikTok — Vídeo HD sem marca d'água",
    subtitle:
      "Downloader online grátis para TikTok, Instagram Reels, Facebook, X (Twitter) e Pinterest. Cole qualquer link e salve vídeos MP4 ou fotos em segundos.",
    placeholder: "Cole o link de TikTok, Instagram, Facebook, X ou Pinterest",
    ctaLabel: "Baixar",
    platformsHeading: "Escolha uma plataforma",
    platforms: [
      { name: "TikTok", tagline: "Baixe vídeos do TikTok sem marca d'água.", path: "/tiktok-downloader" },
      { name: "Instagram", tagline: "Salve Reels, fotos e IGTV em HD.", path: "/instagram-downloader" },
      { name: "Facebook", tagline: "Baixe vídeos e Reels do Facebook.", path: "/facebook-video-downloader" },
      { name: "X / Twitter", tagline: "Baixe vídeos e GIFs do X.", path: "/twitter-video-downloader" },
      { name: "Pinterest", tagline: "Salve Pins e vídeos do Pinterest.", path: "/pinterest-downloader" },
      { name: "TikTok MP3", tagline: "Converta vídeos do TikTok em MP3.", path: "/tiktok-to-mp3" },
    ],
    featuresHeading: "Por que usar SnapTok?",
    features: [
      { title: "HD sem marca d'água", body: "Salve vídeos do TikTok em MP4 HD sem o logo do TikTok." },
      { title: "Áudio MP3", body: "Extraia apenas o áudio de qualquer vídeo como MP3 limpo." },
      { title: "Qualquer dispositivo", body: "Funciona em iPhone, Android, Mac e Windows — sem app." },
      { title: "Grátis e ilimitado", body: "Sem limite diário, sem conta, sem email." },
    ],
    stepsHeading: "Como baixar um vídeo",
    steps: [
      { title: "Copie o link", body: "Abra o TikTok, toque em Compartilhar e escolha Copiar Link." },
      { title: "Cole o link", body: "Cole a URL na caixa no topo desta página." },
      { title: "Baixe em HD", body: "Clique em Baixar e salve o MP4 sem marca d'água." },
    ],
    faqHeading: "Perguntas frequentes",
    faqs: [
      { q: "O downloader de TikTok é grátis?", a: "Sim. SnapTok é 100% grátis, sem cadastro e sem limites." },
      { q: "Há marca d'água nos vídeos?", a: "Não. Os downloads são salvos em MP4 HD sem marca d'água." },
      { q: "Funciona no iPhone?", a: "Sim. Use o Safari, cole o link e salve o arquivo em Arquivos ou Fotos." },
      { q: "Posso baixar vídeos privados?", a: "Não. Apenas vídeos públicos são suportados." },
    ],
  },
};