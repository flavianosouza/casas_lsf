// Visita 3D da cabana em A (T2, base 8 x 9 m). Fotos geradas a partir do modelo 3D (Blender + MiniMax H3).
// Coordenadas das zonas em pixels da planta.webp (1088 x 1920), medidas na própria imagem.

export const BASE = "/visita-3d/cabana-em-a";
export const PLANTA_W = 1088;
export const PLANTA_H = 1920;

export type Foto = { src: string; alt: string; facto: string };
export type Divisao = {
  id: string;
  nome: string;
  cor: string;
  zona?: [number, number, number, number]; // x0, y0, x1, y1 na planta
  fotos: Foto[];
};

export const DIVISOES: Divisao[] = [
  {
    id: "sala",
    nome: "Sala",
    cor: "#FFB547",
    zona: [63, 826, 1050, 1460],
    fotos: [
      {
        src: `${BASE}/sala.webp`,
        alt: "Sala da cabana em A com forro de pinho, empena toda em vidro virada à serra e escada em espinha",
        facto: "Pé-direito até ao cume: 6,93 m. A empena a sul é toda em vidro, com porta de correr para a varanda.",
      },
      {
        src: `${BASE}/sala-mezanino.webp`,
        alt: "Sala vista para o mezanino, com sofá, salamandra e escada em espinha de aço e madeira",
        facto: "Escada em espinha: uma viga central em aço e degraus de madeira sobre chapa de aço.",
      },
    ],
  },
  {
    id: "cozinha",
    nome: "Cozinha",
    cor: "#FF7A45",
    zona: [63, 575, 558, 822],
    fotos: [
      {
        src: `${BASE}/cozinha.webp`,
        alt: "Cozinha em carvalho com ilha, coluna do frigorífico e bancada branca, por baixo do mezanino",
        facto: "Fica por baixo do mezanino: bancada, ilha e coluna do frigorífico em carvalho.",
      },
    ],
  },
  {
    id: "wc",
    nome: "Casa de banho",
    cor: "#3DD68C",
    zona: [63, 222, 558, 570],
    fotos: [
      {
        src: `${BASE}/casa-de-banho.webp`,
        alt: "Casa de banho com duche de nível sem base, porcelanato cinzento e coluna de carvalho com máquina de lavar",
        facto: "Duche de nível, sem base, no mesmo porcelanato do chão. Máquina de lavar e termoacumulador no móvel de carvalho.",
      },
    ],
  },
  {
    id: "quarto1",
    nome: "Quarto 1",
    cor: "#5B9BFF",
    zona: [563, 222, 1050, 822],
    fotos: [
      {
        src: `${BASE}/quarto-1.webp`,
        alt: "Quarto de casal com roupeiro embutido em carvalho sob o telhado inclinado e janela para os pinheiros",
        facto: "Roupeiro embutido com 4,15 m, na parte baixa do telhado, onde não se anda de pé.",
      },
    ],
  },
  {
    id: "quarto2",
    nome: "Quarto 2",
    cor: "#C79BFF",
    fotos: [
      {
        src: `${BASE}/quarto-2.webp`,
        alt: "Quarto no mezanino debaixo do telhado em A, com gavetas embutidas e janela triangular para a serra",
        facto: "No mezanino, a 3,18 m do chão, com janela triangular a norte e gavetas dos dois lados.",
      },
    ],
  },
  {
    id: "varanda",
    nome: "Varanda",
    cor: "#E8D27A",
    zona: [25, 1480, 1085, 1727],
    fotos: [
      {
        src: `${BASE}/varanda.webp`,
        alt: "Varanda coberta em deck de madeira ao longo da empena de vidro, com espreguiçadeiras e vista para o granito",
        facto: "Varanda coberta com 2 m, virada a sul. No verão faz sombra ao vidro.",
      },
    ],
  },
];

// Raios de sol no corte ao comprido (pixels de corte-*.webp, 1088 x 1088), ao meio-dia em Lisboa:
// verão (21/06) 74,6°, inverno (21/12) 27,8°. Calculados pela geometria real do modelo 3D.
export const SOL = {
  verao: {
    pts: "1346.2,103.3 1086.1,111.4 832.2,717.2 1034.3,723.6",
    g: [1244.0, 106.5, 918.9, 720.0],
    texto: "Verão, ao meio-dia: sol a 75°. A varanda de 2 m faz sombra e o sol fica lá fora.",
  },
  inverno: {
    pts: "1366.6,210.0 439.9,659.1 441.6,705.0 769.1,715.3 1294.3,491.3",
    g: [1320.2, 390.6, 440.8, 682.3],
    texto: "Inverno, ao meio-dia: sol a 28°. Entra pelo vidro até ao fundo da sala e aquece a casa.",
  },
};

export const WHATSAPP =
  "https://wa.me/351930423456?text=" +
  encodeURIComponent("Olá! Vi a visita 3D da cabana em A e quero uma casa assim.");
