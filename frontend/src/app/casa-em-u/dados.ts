// Dados da Casa em U (Viral 18): moradia T3 térrea com suíte, isolada, em LSF, lote-tipo de 18 × 25 m.
// Fonte: orçamento-modelo MOD-CASAU-01 de 25/12/2026 (skill orcamento-lsf-obrasnet), sobre a planta 21 verificada a 16/12/2026; tabela de preços de 02/12/2026. Valores sem IVA, salvo indicação.

export const CAPITULOS = [
  { n: 1, nome: "Estaleiro", valor: 3000, inclui: "Mobilização, montagem do estaleiro e ligações provisórias" },
  { n: 2, nome: "Movimento de terras", valor: 2668.8, inclui: "Escavação e preparação da plataforma da casa" },
  { n: 3, nome: "Fundação", valor: 23600.1, inclui: "Laje de fundação em betão armado com isolamento e impermeabilização, e betonilha" },
  { n: 4, nome: "Estrutura LSF", valor: 51380, inclui: "Perfis de aço galvanizado das paredes e do telhado, montagem e projeto de execução" },
  { n: 5, nome: "Envolvente exterior", valor: 22217.85, inclui: "Isolamento térmico e ETICS (capoto) em toda a fachada, andaimes, pintura, soleiras e peitoris" },
  { n: 6, nome: "Cobertura", valor: 21210.9, inclui: "Telhado de 4 águas em telha cerâmica, com subtelha, caleiras e tubos de queda" },
  { n: 7, nome: "Pavimentos", valor: 8522.2, inclui: "Vinílico em toda a casa, cerâmico nas casas de banho e na lavandaria (material até 15 €/m²) e rodapé" },
  { n: 8, nome: "Paredes interiores e tetos", valor: 27909.1, inclui: "Gesso cartonado, isolamento, tetos falsos com alheta, pintura e cerâmico nas casas de banho" },
  { n: 9, nome: "Caixilharias e serralharias", valor: 17812.31, inclui: "Janelas e portas de vidro com vidro duplo (30,7 m² de vão), 8 estores térmicos e porta de entrada" },
  { n: 10, nome: "Carpintarias", valor: 4041, inclui: "8 portas interiores e móveis das casas de banho" },
  { n: 11, nome: "Louças", valor: 2900, inclui: "2 sanitas, 2 lavatórios, base de duche com resguardo e banheira" },
  { n: 12, nome: "Águas, esgotos e água quente", valor: 9000, inclui: "Rede de água e esgotos e kit solar térmico" },
  { n: 13, nome: "Eletricidade e ITED", valor: 10301.42, inclui: "Quadro, tomadas, iluminação e telecomunicações" },
  { n: 14, nome: "AVAC", valor: 3615.02, inclui: "Ar condicionado multi-split" },
  { n: 15, nome: "Deck do pátio", valor: 1456, inclui: "Deck em toda a largura do pátio, entre as duas alas" },
  { n: 16, nome: "Limpeza e entrega", valor: 600, inclui: "Limpeza final de obra" },
] as const;

export const TOTAL_CASA = 210234.7; // sem IVA
export const PROJETO = 10000; // projeto, especialidades, licenciamento e topografia, sem IVA
export const IVA = 50653.98;
export const VALOR_GLOBAL = 270888.68; // casa + projeto, com IVA

// Marcos de pagamento (proposta; percentagens do valor global)
export const MARCOS = [
  { pct: 15, titulo: "Adjudicação: travas o preço", texto: "Sinal de 15%. Travamos o preço da tua casa e arrancamos já o projeto de arquitetura, as especialidades e o licenciamento na câmara." },
  { pct: 20, titulo: "Início da obra", texto: "Com o projeto aprovado (e o crédito do banco, se precisares), arrancamos: terreno preparado e fundação." },
  { pct: 20, titulo: "Estrutura LSF montada", texto: "As paredes e a estrutura do telhado em aço leve, niveladas e aparafusadas." },
  { pct: 15, titulo: "Casa fechada", texto: "Telhado, janelas e fachada com ETICS: a casa já não apanha chuva." },
  { pct: 15, titulo: "Interiores", texto: "Redes de água e eletricidade, paredes e tetos em gesso cartonado." },
  { pct: 10, titulo: "Acabamentos", texto: "Pavimentos, portas interiores e louças instalados." },
  { pct: 5, titulo: "Entrega das chaves", texto: "Vistoria contigo, limpeza final e documentação entregue." },
] as const;

// Cronograma da obra (semanas) com os capítulos que cada tarefa consome
export const TAREFAS = [
  { nome: "Estaleiro e terras", ini: 1, fim: 2, caps: [1, 2], cor: "#7c8796" },
  { nome: "Fundação", ini: 2, fim: 5, caps: [3], cor: "#9aa5b1" },
  { nome: "Estrutura LSF", ini: 6, fim: 9, caps: [4], cor: "#178FC6" },
  { nome: "Telhado", ini: 9, fim: 12, caps: [6], cor: "#3da9d4" },
  { nome: "Fachada ETICS", ini: 10, fim: 15, caps: [5], cor: "#5bbde0" },
  { nome: "Janelas e portas exteriores", ini: 11, fim: 13, caps: [9], cor: "#22c3a6" },
  { nome: "Redes: água, luz, AVAC", ini: 10, fim: 17, caps: [12, 13, 14], cor: "#a78bfa" },
  { nome: "Paredes e tetos", ini: 13, fim: 19, caps: [8], cor: "#F07D17" },
  { nome: "Pavimentos", ini: 17, fim: 20, caps: [7], cor: "#f59e0b" },
  { nome: "Carpintarias, louças e deck", ini: 19, fim: 22, caps: [10, 11, 15], cor: "#eab308" },
  { nome: "Limpeza e entrega", ini: 23, fim: 24, caps: [16], cor: "#10b981" },
] as const;

export const SEMANAS = 24;

export const eur = (v: number) =>
  v.toLocaleString("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export const INCLUI = [
  "Projeto de arquitetura, especialidades, licenciamento e levantamento topográfico",
  "Fundação, estrutura LSF das paredes e do telhado",
  "Telhado de 4 águas em telha cerâmica, com subtelha, caleiras e tubos de queda",
  "Fachada com ETICS (capoto) e pintura",
  "Janelas e portas de vidro com vidro duplo, 8 estores térmicos e porta de entrada",
  "Paredes e tetos em gesso cartonado, com isolamento, tetos falsos com alheta e pintura",
  "Pavimento vinílico e cerâmico nas casas de banho e na lavandaria, com material até 15 €/m² (acima disso pagas só a diferença)",
  "8 portas interiores e móveis das casas de banho",
  "Cozinha: canalizações e pontos elétricos prontos para os móveis",
  "2 casas de banho: sanitas, lavatórios, base de duche com resguardo e banheira",
  "Redes de água, esgotos, eletricidade e telecomunicações, com ligação até 5 m da casa",
  "Quadro técnico de eletricidade e caixa para o contador de água",
  "Água quente com kit solar térmico e ar condicionado multi-split",
  "Deck do pátio, entre as duas alas",
];

export const NAO_INCLUI = [
  "Terreno",
  "Piscina, lugares de estacionamento, muros, portões, caminhos e jardim (orçamentados conforme o terreno)",
  "Forro do beiral e pala sobre a porta de entrada (orçamentados na proposta)",
  "Móveis de cozinha, bancadas e lava-loiça",
  "Eletrodomésticos (placa, forno, exaustor, frigorífico, máquinas)",
  "Roupeiros (orçamentados à parte, se quiseres)",
  "Certificado energético (orçamentado na proposta)",
  "Percurso das redes a mais de 5 m da casa (orçamentado conforme o terreno)",
  "Ramais e ligação às redes públicas, feitos pelas entidades da região (água, saneamento, eletricidade), e as taxas da câmara",
  "Mobiliário e decoração",
];
