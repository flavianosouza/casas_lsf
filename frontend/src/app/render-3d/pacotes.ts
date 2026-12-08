// Pacotes do serviço de 3D (preços aprovados pelo Flaviano a 08/12/2026: lançamento, 5 vagas por semana).
// Valores em cêntimos. Portugal com IVA incluído.
export type Moeda = "pt" | "br";

export const PACOTES = [
  {
    id: "fachada",
    nome: "Fachada",
    valor: { pt: 14900, br: 29700 },
    prazo: "5 dias úteis",
    inclui: ["Maquete 3D da casa a partir do teu projeto", "4 imagens exteriores: dia, noite, vista aérea e da rua", "1 revisão"],
  },
  {
    id: "completa",
    nome: "Casa completa",
    valor: { pt: 29900, br: 59700 },
    prazo: "7 dias úteis",
    inclui: ["Tudo o do pacote Fachada", "Interiores mobilados e decorados, divisão a divisão", "Móveis reais, com link para comprar cada peça", "1 revisão"],
    destaque: true,
  },
  {
    id: "imersivo",
    nome: "Imersivo",
    valor: { pt: 49000, br: 99700 },
    prazo: "10 dias úteis",
    inclui: ["Tudo o da Casa completa", "Visita 360° para andares dentro da casa no telemóvel", "Percursos a andar entre as divisões", "Vídeo aéreo da casa", "Página própria para partilhar com a família ou o banco"],
  },
] as const;

export const MOEDA = { pt: "eur", br: "brl" } as const;

export const preco = (c: number, m: Moeda) =>
  m === "pt"
    ? `${(c / 100).toLocaleString("pt-PT")} €`
    : `R$ ${(c / 100).toLocaleString("pt-BR")}`;
