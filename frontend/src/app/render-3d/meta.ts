import type { Metadata } from "next";
import { TEXTOS, LINGUAS, caminho, HTML_LANG, type Lingua } from "./i18n";

const SITE = "https://casaslsf.com";
/** Metadados de cada língua, com as ligações entre as versões (hreflang). */
export function metaRender(l: Lingua): Metadata {
  const t = TEXTOS[l].meta;
  const languages: Record<string, string> = Object.fromEntries(LINGUAS.map((x) => [HTML_LANG[x], SITE + caminho(x)]));
  languages["x-default"] = SITE + caminho("en");
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: SITE + caminho(l), languages },
    robots: { index: true, follow: true }, // pt aprovada pelo Flaviano a 08/12/2026; traduções pedidas a 09/12/2026
    openGraph: { title: t.ogTitle, description: t.ogDesc, url: SITE + caminho(l), images: ["/render-3d/frente-noite.webp"], type: "website" },
  };
}
