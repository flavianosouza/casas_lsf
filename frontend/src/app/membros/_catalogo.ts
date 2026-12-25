// Catálogo da área de membros: tudo o que se vende no casaslsf.com, pela ordem em que aparece.
// "produto" (e "modelo", no pacote técnico) é o que fica no metadata da sessão do Stripe.
export type Fila = "cursos" | "lotes" | "plantas";
export type Produto = {
  id: string;
  fila: Fila;
  produto: string;
  modelo?: string;
  soCompleto?: boolean; // só abre com o plano Completo do curso
  servico?: boolean; // serviço à medida: não se "desbloqueia", leva à página
  nome: string;
  meta: string;
  img: string;
  preco: string;
  precoBr?: string;
  venda: string;
  desc: string;
};

export const FILAS: { id: Fila; titulo: string; sub: string }[] = [
  { id: "cursos", titulo: "Cursos", sub: "O que já é teu e o que podes desbloquear" },
  { id: "lotes", titulo: "Guias dos lotes", sub: "Antes de dares sinal por um terreno" },
  { id: "plantas", titulo: "Plantas e projetos", sub: "Para construir sem ser enganado" },
];

const guia = (concelho: string, rota: string, paginas: number, desc: string): Produto => ({
  id: rota, fila: "lotes", produto: rota, nome: `Lotes de ${concelho}`, meta: `Guia em PDF · ${paginas} páginas`,
  img: `/${rota}/og.jpg`, preco: "19,99 €", venda: `/${rota}#comprar`, desc,
});

const pacote = (modelo: string, nome: string, img: string, tipo: string): Produto => ({
  id: `pacote-${modelo}`, fila: "plantas", produto: "pacote-tecnico", modelo, nome: `Pacote técnico · ${nome}`, meta: "DWG editável",
  img, preco: "19,99 €", precoBr: "R$ 100", venda: `/${modelo}`,
  desc: `${tipo}. Desenhos em DWG, DXF e PDF e mapa de quantidades em Excel, para levares ao teu arquiteto.`,
});

export const CATALOGO: Produto[] = [
  {
    id: "cia", fila: "cursos", produto: "construtora-ia", nome: "Construtora com IA", meta: "Curso · módulos 0 a 5 · 20 aulas",
    img: "/construtora-com-ia/thumbs/hero.jpg", preco: "47 €", precoBr: "R$ 197", venda: "/construtora-com-ia#comprar",
    desc: "Conteúdo que vende, da planta à imagem, atendimento automático, orçamento e proposta, página de venda e anúncios. Com o kit de 12 prompts mestre.",
  },
  {
    id: "cia-m6", fila: "cursos", produto: "construtora-ia", soCompleto: true, nome: "Módulo 6 · A tua própria máquina", meta: "Versão Completo · 6 aulas",
    img: "/construtora-com-ia/thumbs/m6.jpg", preco: "97 €", precoBr: "R$ 397", venda: "/construtora-com-ia#comprar",
    desc: "Respostas automáticas no Instagram e vídeo com o teu avatar, sem mensalidades de plataformas: n8n, API da Meta e GPU alugada à hora.",
  },
  guia("Sesimbra", "lotes-sesimbra", 15, "Guia em PDF, mapa dos 473 lotes da Ribeira do Marchante e 23 documentos oficiais."),
  guia("Sintra", "lotes-sintra", 14, "Guia em PDF, mapa das zonas do PDM de Sintra e documentos oficiais."),
  guia("Cascais", "lotes-cascais", 14, "Guia em PDF, mapa das zonas do PDM e do Parque Natural em Cascais e documentos oficiais."),
  guia("Vila Franca de Xira", "lotes-vila-franca-de-xira", 14, "Guia em PDF, mapa das zonas do PDM e das zonas inundáveis de Vila Franca de Xira e documentos oficiais."),
  guia("Palmela", "lotes-palmela", 16, "Guia em PDF, o mapa das 146 zonas do PDM novo de Palmela e documentos oficiais."),
  {
    id: "terrenos-augi-sintra", fila: "lotes", produto: "terrenos-augi-sintra", nome: "Terrenos nas AUGI de Sintra", meta: "Guia em PDF · 16 páginas",
    img: "/terrenos-augi-sintra/og.jpg", preco: "49 €", venda: "/terrenos-augi-sintra#comprar",
    desc: "Guia em PDF, mapas lote a lote, tabelas e os 77 terrenos à venda dentro de AUGI.",
  },
  {
    id: "guia-casa-lsf", fila: "plantas", produto: "guia-casa-lsf", nome: "Como construir a tua casa LSF em Portugal sem ser enganado", meta: "Guia em PDF · 16 páginas",
    img: "/guia-casa-lsf/capa.webp", preco: "27 €", venda: "/guia-casa-lsf#comprar",
    desc: "Os erros, as perguntas a fazer, o orçamento e as checklists para acompanhares a tua obra.",
  },
  pacote("casa-serra", "Casa Serra", "/casa-serra/frente-dia.webp", "Moradia T3 térrea em L, em banda, lote de 10 × 30 m"),
  pacote("casa-em-u", "Casa em U", "/casa-em-u/og.jpg", "Moradia T3 térrea com suíte, isolada, à volta de um pátio, lote de 18 × 25 m"),
  pacote("casa-em-c", "Casa em C", "/casa-em-c/jardim.webp", "Moradia T4 isolada de 2 pisos, com pátio e terraço, lote de 15 × 25 m"),
  pacote("moradia-t3-em-l", "Moradia T3 em L", "/moradia-t3-em-l/vista-dia.webp", "Moradia T3 térrea em L com pátio, isolada, lote de 20 × 34 m"),
  pacote("moradia-t4-em-u", "Moradia T4 em U", "/moradia-t4-em-u/vista-dia.webp", "Moradia T4 + escritório térrea em U, isolada, lote de 26 × 40 m"),
  pacote("casa-do-arco", "Casa do Arco", "/casa-do-arco/og.jpg", "Moradia isolada com 2 fogos (T2 no rés-do-chão e T3 no 1.º andar)"),
  {
    id: "render-3d", fila: "plantas", produto: "render-3d", servico: true, nome: "A tua casa em 3D", meta: "Serviço · a partir do teu projeto",
    img: "/render-3d/frente-noite.webp", preco: "Serviço", venda: "/render-3d",
    desc: "Imagens realistas da tua casa a partir do projeto. Entrega depois de recebermos os desenhos.",
  },
];
