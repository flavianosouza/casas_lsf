// Dados da Casa em C (Viral 10D): moradia T4 isolada de 2 pisos em LSF, lote-tipo de 15 × 25 m.
// Fonte: orçamento-modelo MOD-CASAC-01 de 14/12/2026 (skill orcamento-lsf-obrasnet), sobre a planta 6 verificada a 10/12/2026; tabela de preços de 02/12/2026. Valores sem IVA, salvo indicação.

export const CAPITULOS = [
  { n: 1, nome: "Estaleiro", valor: 3000, inclui: "Mobilização, montagem do estaleiro e ligações provisórias" },
  { n: 2, nome: "Movimento de terras", valor: 2208.0, inclui: "Escavação e preparação da plataforma da casa" },
  { n: 3, nome: "Fundação", valor: 19552.2, inclui: "Laje de fundação em betão armado com isolamento e impermeabilização, e betonilha do piso 0" },
  { n: 4, nome: "Estrutura LSF", valor: 83833.18, inclui: "Perfis de aço galvanizado dos 2 pisos, laje do piso 1, laje do terraço, cobertura, platibandas, escada, montagem e projeto de execução" },
  { n: 5, nome: "Envolvente exterior", valor: 29962.58, inclui: "Isolamento térmico e ETICS (capoto) em toda a fachada, andaimes, pintura, soleiras e peitoris" },
  { n: 6, nome: "Cobertura e terraço", valor: 9002.5, inclui: "Cobertura plana em painel sanduíche atrás da platibanda, rufos e capeamentos, caleiras, tubos de queda e deck do terraço" },
  { n: 7, nome: "Pavimentos", valor: 11620.5, inclui: "Betonilha do piso 1, vinílico em toda a casa, cerâmico nas casas de banho e na lavandaria (material até 15 €/m²) e rodapé" },
  { n: 8, nome: "Paredes interiores e tetos", valor: 32949.4, inclui: "Gesso cartonado, isolamento, tetos falsos com alheta, pintura e cerâmico nas casas de banho" },
  { n: 9, nome: "Caixilharias e serralharias", valor: 33790.04, inclui: "Janelas e portas de vidro com vidro duplo (62,7 m² de vão), 6 estores térmicos, porta de entrada e guarda da escada" },
  { n: 10, nome: "Carpintarias e escada", valor: 4398.45, inclui: "7 portas interiores, degraus da escada em madeira e móveis das casas de banho" },
  { n: 11, nome: "Louças", valor: 2900, inclui: "2 sanitas, 2 lavatórios, base de duche com resguardo e banheira" },
  { n: 12, nome: "Águas, esgotos e água quente", valor: 9000, inclui: "Rede de água e esgotos e kit solar térmico" },
  { n: 13, nome: "Eletricidade e ITED", valor: 13136.6, inclui: "Quadro, tomadas, iluminação e telecomunicações" },
  { n: 14, nome: "AVAC", valor: 3615.02, inclui: "Ar condicionado multi-split" },
  { n: 16, nome: "Limpeza e entrega", valor: 600, inclui: "Limpeza final de obra" },
] as const;

export const TOTAL_CASA = 259568.47; // sem IVA
export const PROJETO = 10000; // projeto, especialidades, licenciamento e topografia, sem IVA
export const IVA = 62000.75;
export const VALOR_GLOBAL = 331569.22; // casa + projeto, com IVA

// Marcos de pagamento (proposta; percentagens do valor global)
export const MARCOS = [
  { pct: 15, titulo: "Adjudicação: travas o preço", texto: "Sinal de 15%. Travamos o preço da tua casa e arrancamos já o projeto de arquitetura, as especialidades e o licenciamento na câmara." },
  { pct: 20, titulo: "Início da obra", texto: "Com o projeto aprovado (e o crédito do banco, se precisares), arrancamos: terreno preparado e fundação." },
  { pct: 20, titulo: "Estrutura LSF montada", texto: "Os dois pisos, as lajes e a cobertura em aço leve, nivelados e aparafusados." },
  { pct: 15, titulo: "Casa fechada", texto: "Cobertura, janelas e fachada com ETICS: a casa já não apanha chuva." },
  { pct: 15, titulo: "Interiores", texto: "Redes de água e eletricidade, paredes e tetos em gesso cartonado." },
  { pct: 10, titulo: "Acabamentos", texto: "Pavimentos, escada, portas interiores e louças instalados." },
  { pct: 5, titulo: "Entrega das chaves", texto: "Vistoria contigo, limpeza final e documentação entregue." },
] as const;

// Cronograma da obra (semanas) com os capítulos que cada tarefa consome
export const TAREFAS = [
  { nome: "Estaleiro e terras", ini: 1, fim: 2, caps: [1, 2], cor: "#7c8796" },
  { nome: "Fundação", ini: 2, fim: 5, caps: [3], cor: "#9aa5b1" },
  { nome: "Estrutura LSF dos 2 pisos", ini: 6, fim: 11, caps: [4], cor: "#178FC6" },
  { nome: "Cobertura e terraço", ini: 11, fim: 13, caps: [6], cor: "#3da9d4" },
  { nome: "Fachada ETICS", ini: 12, fim: 17, caps: [5], cor: "#5bbde0" },
  { nome: "Janelas e portas exteriores", ini: 13, fim: 15, caps: [9], cor: "#22c3a6" },
  { nome: "Redes: água, luz, AVAC", ini: 12, fim: 19, caps: [12, 13, 14], cor: "#a78bfa" },
  { nome: "Paredes e tetos", ini: 15, fim: 21, caps: [8], cor: "#F07D17" },
  { nome: "Pavimentos e escada", ini: 19, fim: 22, caps: [7], cor: "#f59e0b" },
  { nome: "Carpintarias e louças", ini: 21, fim: 24, caps: [10, 11], cor: "#eab308" },
  { nome: "Limpeza e entrega", ini: 25, fim: 26, caps: [16], cor: "#10b981" },
] as const;

export const SEMANAS = 26;

export const eur = (v: number) =>
  v.toLocaleString("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export const INCLUI = [
  "Projeto de arquitetura, especialidades, licenciamento e levantamento topográfico",
  "Fundação, estrutura LSF dos 2 pisos, lajes e cobertura plana atrás da platibanda",
  "Fachada com ETICS (capoto) e pintura",
  "Terraço sobre a entrada com deck",
  "Janelas e portas de vidro com vidro duplo, 6 estores térmicos e porta de entrada",
  "Escada com degraus em madeira e guarda",
  "Paredes e tetos em gesso cartonado, com isolamento, tetos falsos com alheta e pintura",
  "Pavimento vinílico e cerâmico nas casas de banho e na lavandaria, com material até 15 €/m² (acima disso pagas só a diferença)",
  "Portas interiores e móveis das casas de banho",
  "Cozinha: canalizações e pontos elétricos prontos para os móveis",
  "2 casas de banho: sanitas, lavatórios, base de duche com resguardo e banheira",
  "Redes de água, esgotos, eletricidade e telecomunicações, com ligação até 5 m da casa",
  "Quadro técnico de eletricidade e caixa para o contador de água",
  "Água quente com kit solar térmico e ar condicionado multi-split",
];

export const NAO_INCLUI = [
  "Terreno",
  "Deck do jardim, lugares de estacionamento, muros, portões, caminhos e jardim (orçamentados conforme o terreno)",
  "Guarda em vidro, impermeabilização e isolamento do terraço (orçamentados na proposta)",
  "Claraboia sobre a escada, palas e ripado de madeira da fachada (orçamentados na proposta)",
  "Móveis de cozinha, bancadas, ilha e lava-loiça",
  "Eletrodomésticos (placa, forno, exaustor, frigorífico, máquinas)",
  "Roupeiros (orçamentados à parte, se quiseres)",
  "Certificado energético (orçamentado na proposta)",
  "Percurso das redes a mais de 5 m da casa (orçamentado conforme o terreno)",
  "Ramais e ligação às redes públicas, feitos pelas entidades da região (água, saneamento, eletricidade), e as taxas da câmara",
  "Mobiliário e decoração",
];
