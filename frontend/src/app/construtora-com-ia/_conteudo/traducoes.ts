// Textos das aulas por língua. O português de Portugal é o original (aulas.ts);
// as outras línguas trocam títulos e corpo e reaproveitam os links da aula original.
import { MODULOS, type Modulo } from "./aulas";
import { BR } from "./aulas.br";
import { EN } from "./aulas.en";

export type Lingua = "pt" | "br" | "en";
export type Traducao = {
  modulos: Record<string, { titulo: string; resumo: string }>;
  aulas: Record<string, { titulo: string; corpo: string }>;
};

const TRADUCOES: Record<"br" | "en", Traducao> = { br: BR, en: EN };

export function modulosEm(l: Lingua): Modulo[] {
  if (l === "pt") return MODULOS;
  const t = TRADUCOES[l];
  return MODULOS.map((m) => ({
    ...m,
    ...(t.modulos[m.id] || {}),
    aulas: m.aulas.map((a) => {
      const x = t.aulas[a.id];
      if (!x) return a;
      const links = Array.from(a.corpo.matchAll(/href="([^"]+)"/g), (h) => h[1]);
      return { ...a, titulo: x.titulo, corpo: x.corpo.replace(/\{\{L(\d)\}\}/g, (_, n: string) => links[Number(n) - 1] || "#") };
    }),
  }));
}
