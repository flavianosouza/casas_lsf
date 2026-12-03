// Dados da cabana em A (reel V5). Fonte: Orcamento_LSF_V5_cabana_em_A_INTERNO.xlsx (03/12/2026),
// estimativa sobre o modelo 3D do reel, tabela de preços de 02/12/2026. Valores sem IVA, salvo indicação.

export const CAPITULOS = [
  { n: 1, nome: "Estaleiro", valor: 3000, inclui: "Montagem do estaleiro e ligações provisórias de água e luz" },
  { n: 2, nome: "Movimento de terras", valor: 1742.4, inclui: "Escavação e preparação da plataforma da casa e da varanda" },
  { n: 3, nome: "Fundação", valor: 13200, inclui: "Laje de fundação em betão armado com isolamento e impermeabilização, por baixo da casa e da varanda" },
  { n: 4, nome: "Estrutura LSF", valor: 42491.84, inclui: "Os pórticos em A, as empenas, as paredes interiores e a laje do mezanino em aço galvanizado, com montagem e projeto de execução" },
  { n: 5, nome: "Empena norte e andaimes", valor: 7055.62, inclui: "Isolamento térmico pelo exterior (ETICS) e pintura na empena norte, soleiras, peitoris e andaimes de toda a obra" },
  { n: 6, nome: "Cobertura", valor: 19398, inclui: "As duas águas em painel sanduíche escuro, do chão ao cume, com cumeeira e remates" },
  { n: 7, nome: "Pavimentos e deck", valor: 10026.6, inclui: "Betonilha, vinílico em toda a casa, cerâmico na casa de banho (material até 15 €/m²), rodapé e deck da varanda" },
  { n: 8, nome: "Paredes, forros e tetos", valor: 17501, inclui: "Lã mineral, forro das águas em pinho envernizado, gesso cartonado, teto falso, cerâmico na casa de banho e pintura" },
  { n: 9, nome: "Caixilharias e guardas", valor: 12552.76, inclui: "Empena sul toda em vidro duplo com porta de correr, janelas a norte, 2 estores térmicos e guardas do mezanino e da escada" },
  { n: 10, nome: "Carpintarias e escada", valor: 8120.5, inclui: "Escada em espinha de peixe em aço e madeira, com transporte e montagem, 2 portas interiores e móvel da casa de banho" },
  { n: 11, nome: "Louças", valor: 1600, inclui: "Sanita, lavatório, duche e resguardo" },
  { n: 12, nome: "Águas, esgotos e água quente", valor: 7000, inclui: "Redes de água e esgotos e kit solar térmico (água quente)" },
  { n: 13, nome: "Eletricidade e telecomunicações", valor: 6981.73, inclui: "Quadro, tomadas, iluminação e telecomunicações" },
  { n: 14, nome: "Ar condicionado e salamandra", valor: 5565.02, inclui: "Ar condicionado multi-split e salamandra a lenha com tubo de fumos em inox" },
  { n: 15, nome: "Limpeza e entrega", valor: 600, inclui: "Limpeza final de obra" },
] as const;

export const TOTAL_CASA = 156835.47; // sem IVA
export const PROJETO = 10000; // projeto, especialidades, licenciamento e topografia, sem IVA
export const IVA = 38372.16;
export const VALOR_GLOBAL = 205207.62; // casa + projeto, com IVA

export const MARCOS = [
  { pct: 15, titulo: "Adjudicação: travas o preço", texto: "Sinal de 15%. Travamos o preço da tua cabana e arrancamos já o projeto de arquitetura, as especialidades e o licenciamento na câmara." },
  { pct: 20, titulo: "Início da obra", texto: "Com o projeto aprovado (e o crédito do banco, se precisares), arrancamos: terreno preparado e fundação." },
  { pct: 20, titulo: "Estrutura LSF montada", texto: "Todos os pórticos em A de pé, nivelados e aparafusados, com o mezanino." },
  { pct: 15, titulo: "Casa fechada", texto: "Cobertura, empena de vidro e empena norte: a casa já não apanha chuva." },
  { pct: 15, titulo: "Interiores", texto: "Redes de água e eletricidade, isolamento, forros e paredes." },
  { pct: 10, titulo: "Acabamentos", texto: "Pavimentos, escada, portas, louças e deck da varanda." },
  { pct: 5, titulo: "Entrega das chaves", texto: "Vistoria contigo, limpeza final e documentação entregue." },
] as const;

export const TAREFAS = [
  { nome: "Estaleiro e terras", ini: 1, fim: 1, caps: [1, 2], cor: "#7c8796" },
  { nome: "Fundação", ini: 2, fim: 4, caps: [3], cor: "#9aa5b1" },
  { nome: "Estrutura LSF", ini: 5, fim: 7, caps: [4], cor: "#178FC6" },
  { nome: "Cobertura", ini: 8, fim: 9, caps: [6], cor: "#3da9d4" },
  { nome: "Vidro e janelas", ini: 9, fim: 11, caps: [9], cor: "#22c3a6" },
  { nome: "Empena norte (ETICS)", ini: 10, fim: 11, caps: [5], cor: "#5bbde0" },
  { nome: "Redes: água, luz, AVAC", ini: 9, fim: 13, caps: [12, 13, 14], cor: "#a78bfa" },
  { nome: "Forros, paredes e tetos", ini: 11, fim: 15, caps: [8], cor: "#F07D17" },
  { nome: "Pavimentos e deck", ini: 14, fim: 16, caps: [7], cor: "#f59e0b" },
  { nome: "Escada, portas e louças", ini: 15, fim: 17, caps: [10, 11], cor: "#eab308" },
  { nome: "Limpeza e entrega", ini: 18, fim: 18, caps: [15], cor: "#10b981" },
] as const;

export const SEMANAS = 18;

/** Curva S: percentagem acumulada do custo da casa no fim de cada semana. */
export function curvaS(): number[] {
  const porCap = new Map<number, number>(CAPITULOS.map((c) => [c.n, c.valor]));
  const semana = new Array(SEMANAS + 1).fill(0);
  for (const t of TAREFAS) {
    const v = t.caps.reduce((s, c) => s + (porCap.get(c) ?? 0), 0);
    const n = t.fim - t.ini + 1;
    for (let w = t.ini; w <= t.fim; w++) semana[w] += v / n;
  }
  const total = semana.reduce((a, b) => a + b, 0);
  const acc: number[] = [0];
  let s = 0;
  for (let w = 1; w <= SEMANAS; w++) {
    s += semana[w];
    acc.push((s / total) * 100);
  }
  return acc;
}

export const eur = (v: number) =>
  v.toLocaleString("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export const DIVISOES = [
  ["Sala", "36,8 m²", "8 × 4,6 m, com pé-direito até ao cume (6,93 m)"],
  ["Cozinha", "7,6 m²", "Por baixo do mezanino, aberta para a sala"],
  ["Quarto 1", "16,8 m²", "No rés-do-chão, com janela a norte"],
  ["Casa de banho", "9,2 m²", "Com duche e espaço para a máquina de lavar"],
  ["Quarto 2", "19,4 m²", "No mezanino, a 3,18 m do chão"],
  ["Varanda coberta", "17,6 m²", "8,8 × 2 m em deck, virada a sul"],
] as const;

export const INCLUI = [
  "Projeto de arquitetura, especialidades, licenciamento e levantamento topográfico",
  "Fundação, estrutura LSF em A e cobertura em painel sanduíche escuro",
  "Empena sul toda em vidro duplo, com porta de correr para a varanda",
  "Empena norte com isolamento pelo exterior (ETICS) e janelas com vidro duplo",
  "Isolamento em lã mineral e paredes em gesso cartonado, com pintura",
  "Mezanino com escada em espinha, degraus de madeira maciça e guardas em aço",
  "Forro das águas em pinho envernizado, por dentro e na varanda, como nas imagens",
  "Pavimento vinílico e cerâmico na casa de banho, com material até 15 €/m² (acima disso pagas só a diferença)",
  "Portas interiores e móvel da casa de banho",
  "Cozinha: canalizações e pontos elétricos prontos para os móveis",
  "Casa de banho: sanita, lavatório, duche e resguardo",
  "Redes de água, esgotos, eletricidade e telecomunicações da casa, com ligação até 5 m da casa",
  "Quadro técnico de eletricidade e caixa para o contador de água",
  "Água quente com kit solar térmico",
  "Ar condicionado multi-split e salamandra a lenha",
  "Deck da varanda coberta",
];

export const NAO_INCLUI = [
  "Terreno",
  "Móveis de cozinha, bancada e lava-loiça",
  "Eletrodomésticos (placa, forno, exaustor, frigorífico, máquinas)",
  "Roupeiros e arrumação embutida por baixo do telhado",
  "Painéis fotovoltaicos para produzir eletricidade",
  "Muros, portões, caminhos e jardim (orçamentados conforme o terreno)",
  "Certificado energético (orçamentado na proposta)",
  "Percurso das redes a mais de 5 m da casa (orçamentado conforme o terreno)",
  "Ramais e ligação às redes públicas, feitos pelas entidades da região (água, saneamento, eletricidade), e as taxas da câmara",
  "Mobiliário e decoração",
];
