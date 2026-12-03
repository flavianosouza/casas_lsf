// Dados da moradia T4 em U com pátio (Viral 06). Fonte: Viral06_T4_em_U_orcamento_INTERNO.xlsx (03/12/2026),
// estimativa sobre a planta de estudo, tabela de preços de 02/12/2026. Valores sem IVA, salvo indicação.

export const CAPITULOS = [
  { n: 1, nome: "Estaleiro", valor: 3000, inclui: "Montagem do estaleiro, ligações provisórias, segurança e seguros" },
  { n: 2, nome: "Movimento de terras", valor: 5151, inclui: "Limpeza, escavação e regularização do terreno da implantação" },
  { n: 3, nome: "Fundação", valor: 39024, inclui: "Laje de fundação em betão armado com isolamento e impermeabilização" },
  { n: 4, nome: "Estrutura LSF", valor: 94010, inclui: "Perfis de aço galvanizado calculados, montagem e projeto de execução" },
  { n: 5, nome: "Envolvente exterior", valor: 36288.7, inclui: "Isolamento térmico e ETICS (capoto) em toda a fachada, andaimes, pintura, soleiras e peitoris" },
  { n: 6, nome: "Cobertura", valor: 20203.2, inclui: "Cobertura plana em painel sanduíche, com platibanda, rufos e tubos de queda" },
  { n: 7, nome: "Pavimentos", valor: 23141.5, inclui: "Betonilha, vinílico ou cerâmico em toda a casa e na garagem (material até 15 €/m²) e rodapé" },
  { n: 8, nome: "Paredes interiores e tetos", valor: 54577.45, inclui: "Gesso cartonado, isolamento, tetos falsos, pintura e cerâmico nas casas de banho" },
  { n: 9, nome: "Caixilharias e serralharias", valor: 43358.62, inclui: "Janelas e portas de correr com vidro duplo, 16 estores térmicos, porta de entrada e portão da garagem" },
  { n: 10, nome: "Carpintarias", valor: 6711.5, inclui: "Portas interiores e móveis das casas de banho" },
  { n: 11, nome: "Louças", valor: 4500, inclui: "Sanitas, lavatórios, base de duche com resguardo e banheira" },
  { n: 12, nome: "Águas, esgotos e água quente", valor: 11000, inclui: "Redes de água e esgotos e kit solar térmico (água quente)" },
  { n: 13, nome: "Eletricidade, ITED e certificações", valor: 19881.43, inclui: "Quadro, tomadas, iluminação, telecomunicações e certificados" },
  { n: 14, nome: "AVAC e ventilação", valor: 3615.02, inclui: "Ar condicionado multi-split" },
  { n: 15, nome: "Deck do pátio e portão pedonal", valor: 8936, inclui: "Deck no pátio com cerca de 87 m² e portão pedonal" },
  { n: 16, nome: "Limpeza e entrega", valor: 600, inclui: "Limpeza final e telas finais" },
] as const;

export const TOTAL_CASA = 373998.42; // sem IVA
export const PROJETO = 10000; // projeto, especialidades, licenciamento e topografia, sem IVA
export const IVA = 88319.64;
export const VALOR_GLOBAL = 472318.06; // casa + projeto, com IVA
export const PISCINA = 34113.19; // opcional, com IVA (31,2 m²)

// Marcos de pagamento (proposta; percentagens do valor global)
export const MARCOS = [
  { pct: 15, titulo: "Adjudicação: travas o preço", texto: "Sinal de 15%. Travamos o preço da tua casa e arrancamos já o projeto de arquitetura, as especialidades e o licenciamento na câmara." },
  { pct: 20, titulo: "Início da obra", texto: "Com o projeto aprovado (e o crédito do banco, se precisares), arrancamos: terreno preparado e fundação." },
  { pct: 20, titulo: "Estrutura LSF montada", texto: "Todo o esqueleto de aço em pé, nivelado e aparafusado." },
  { pct: 15, titulo: "Casa fechada", texto: "Cobertura, janelas e fachada com ETICS: a casa já não apanha chuva." },
  { pct: 15, titulo: "Interiores", texto: "Redes de água e eletricidade, paredes e tetos em gesso cartonado." },
  { pct: 10, titulo: "Acabamentos", texto: "Pavimentos, portas interiores e louças instalados." },
  { pct: 5, titulo: "Entrega das chaves", texto: "Vistoria contigo, limpeza final e documentação entregue." },
] as const;

// Cronograma da obra (semanas) com os capítulos que cada tarefa consome
export const TAREFAS = [
  { nome: "Estaleiro e terras", ini: 1, fim: 2, caps: [1, 2], cor: "#7c8796" },
  { nome: "Fundação", ini: 2, fim: 5, caps: [3], cor: "#9aa5b1" },
  { nome: "Estrutura LSF", ini: 6, fim: 9, caps: [4], cor: "#178FC6" },
  { nome: "Cobertura", ini: 9, fim: 11, caps: [6], cor: "#3da9d4" },
  { nome: "Fachada ETICS", ini: 10, fim: 15, caps: [5], cor: "#5bbde0" },
  { nome: "Janelas e portas exteriores", ini: 11, fim: 13, caps: [9], cor: "#22c3a6" },
  { nome: "Redes: água, luz, AVAC", ini: 10, fim: 17, caps: [12, 13, 14], cor: "#a78bfa" },
  { nome: "Paredes e tetos", ini: 13, fim: 19, caps: [8], cor: "#F07D17" },
  { nome: "Pavimentos", ini: 17, fim: 20, caps: [7], cor: "#f59e0b" },
  { nome: "Carpintarias, louças e deck", ini: 19, fim: 22, caps: [10, 11, 15], cor: "#eab308" },
  { nome: "Limpeza e entrega", ini: 23, fim: 24, caps: [16], cor: "#10b981" },
] as const;

export const SEMANAS = 24;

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

export const INCLUI = [
  "Projeto de arquitetura, especialidades, licenciamento e levantamento topográfico",
  "Fundação, estrutura LSF, cobertura plana e fachada com ETICS",
  "Janelas com vidro duplo, estores térmicos e porta de entrada",
  "Paredes e tetos em gesso cartonado e pintura",
  "Pavimento vinílico ou cerâmico e cerâmico nas casas de banho, com material até 15 €/m² (acima disso pagas só a diferença)",
  "Portas interiores e móveis das casas de banho",
  "Cozinha: canalizações e pontos elétricos prontos para os móveis",
  "Casas de banho: sanitas, lavatórios, base de duche com resguardo e banheira",
  "Redes de água, esgotos, eletricidade e telecomunicações da casa, com ligação até 5 m da casa",
  "Quadro técnico de eletricidade e caixa para o contador de água",
  "Água quente com kit solar térmico",
  "Ar condicionado multi-split",
  "Portão da garagem",
  "Portão pedonal",
  "Deck no pátio",
];

export const NAO_INCLUI = [
  "Terreno",
  "Móveis de cozinha, bancada e lava-loiça",
  "Eletrodomésticos (placa, forno, exaustor, frigorífico, máquinas)",
  "Roupeiros (orçamentados à parte, se quiseres)",
  "Painéis fotovoltaicos para produzir eletricidade",
  "Muros de vedação, portão de viatura, caminhos e jardim (orçamentados conforme o terreno)",
  "Pérgola ou cobertura do pátio",
  "Piscina (opcional, valor indicado acima)",
  "Certificado energético (orçamentado na proposta)",
  "Percurso das redes a mais de 5 m da casa (orçamentado conforme o terreno)",
  "Ramais e ligação às redes públicas, feitos pelas entidades da região (água, saneamento, eletricidade), e as taxas da câmara",
  "Mobiliário e decoração",
];
