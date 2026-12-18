import type { Concelho } from "@/lib/mapaFunil";

// Textos da página de captura do mapa grátis, por concelho (os números vêm dos guias e das páginas de cada concelho).
export const PAGINA: Record<Concelho, {
  nome: string; titulo: string; texto: string; img: string; w: number; h: number; alt: string; capa: string;
}> = {
  cascais: {
    nome: "Cascais",
    titulo: "O mapa das zonas do PDM de Cascais, grátis no teu email",
    texto: "Todo o concelho numa só imagem, com a cor de cada terreno e a chave para a leres. É a cor que decide o que a câmara te deixa construir: vê-a antes de dares sinal.",
    img: "/lotes-cascais/mapa.webp", w: 2000, h: 1384,
    alt: "Planta de ordenamento do PDM de Cascais com as zonas de todo o concelho",
    capa: "/lotes-cascais/p1.webp",
  },
  sintra: {
    nome: "Sintra",
    titulo: "O mapa das zonas do PDM de Sintra, grátis no teu email",
    texto: "Todo o concelho numa só imagem: às riscas é solo urbano, de cor lisa é solo rústico. É a cor que decide o que a câmara te deixa construir: vê-a antes de dares sinal.",
    img: "/lotes-sintra/mapa.webp", w: 2400, h: 2120,
    alt: "Planta de ordenamento do PDM de Sintra com as zonas de todo o concelho",
    capa: "/lotes-sintra/p1.webp",
  },
  sesimbra: {
    nome: "Sesimbra",
    titulo: "O mapa dos lotes de Sesimbra, grátis no teu email",
    texto: "Os 473 lotes da Ribeira do Marchante, quarteirão a quarteirão, com o lado da rua e o sol de cada lote. Vê onde fica o teu antes de dares sinal.",
    img: "/lotes-sesimbra/mapa.webp", w: 2400, h: 1214,
    alt: "Mapa dos lotes da Ribeira do Marchante, em Sesimbra",
    capa: "/lotes-sesimbra/p1.webp",
  },
  "vila-franca-de-xira": {
    nome: "Vila Franca de Xira",
    titulo: "O mapa das zonas do PDM de Vila Franca de Xira, grátis no teu email",
    texto: "Todo o concelho numa só imagem, com a cor de cada terreno. É a cor que decide o que a câmara te deixa construir: vê-a antes de dares sinal.",
    img: "/lotes-vila-franca-de-xira/mapa.webp", w: 2000, h: 2201,
    alt: "Planta de ordenamento do PDM de Vila Franca de Xira com as zonas de todo o concelho",
    capa: "/lotes-vila-franca-de-xira/p1.webp",
  },
  palmela: {
    nome: "Palmela",
    titulo: "O mapa das zonas do PDM de Palmela, grátis no teu email",
    texto: "O plano mudou em agosto e a carta oficial na internet ainda mostra o de 1997. Desenhei as 146 zonas onde o plano novo admite mesmo uma casa: vê-as antes de dares sinal.",
    img: "/lotes-palmela/mapa.webp", w: 2000, h: 1308,
    alt: "Planta de ordenamento do PDM de Palmela com as zonas onde o plano admite casa",
    capa: "/lotes-palmela/p1.webp",
  },
};
