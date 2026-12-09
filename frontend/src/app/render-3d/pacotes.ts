// Pacotes do serviço de 3D (preços aprovados pelo Flaviano a 08/12/2026: lançamento, 5 vagas por semana).
// Valores em cêntimos. Portugal com IVA incluído.
export type Moeda = "pt" | "br" | "ch" | "uk" | "no";
// Preços mais altos fora da UE, em moeda local (teste aprovado pelo Flaviano a 09/12/2026). Na UE fica sempre o preço em euros.
export const PAISES_FX = ["ch", "uk", "no"] as const;

export const PACOTES = [
  {
    id: "fachada",
    nome: "Fachada",
    valor: { pt: 14900, br: 29700, ch: 19900, uk: 17900, no: 229000 },
    prazo: "5 dias úteis",
    inclui: ["Maquete 3D da casa a partir do teu projeto", "4 imagens exteriores: dia, noite, vista aérea e da rua", "1 revisão"],
  },
  {
    id: "completa",
    nome: "Casa completa",
    valor: { pt: 29900, br: 59700, ch: 39900, uk: 34900, no: 449000 },
    prazo: "7 dias úteis",
    inclui: ["Tudo o do pacote Fachada", "Interiores mobilados e decorados, divisão a divisão", "Móveis reais, com link para comprar cada peça", "1 revisão"],
    destaque: true,
  },
  {
    id: "imersivo",
    nome: "Imersivo",
    valor: { pt: 49000, br: 99700, ch: 69000, uk: 59000, no: 769000 },
    prazo: "10 dias úteis",
    inclui: ["Tudo o da Casa completa", "Visita 360° para andares dentro da casa no telemóvel", "Percursos a andar entre as divisões", "Vídeo aéreo da casa", "Página própria para partilhar com a família ou o banco"],
  },
] as const;

export const MOEDA = { pt: "eur", br: "brl", ch: "chf", uk: "gbp", no: "nok" } as const;

export const preco = (c: number, m: Moeda) => {
  const v = c / 100;
  if (m === "br") return `R$ ${v.toLocaleString("pt-BR")}`;
  if (m === "ch") return `CHF ${v.toLocaleString("de-CH")}`;
  if (m === "uk") return `£${v.toLocaleString("en-GB")}`;
  if (m === "no") return `${v.toLocaleString("nb-NO")} kr`;
  return `${v.toLocaleString("pt-PT")} €`;
};
