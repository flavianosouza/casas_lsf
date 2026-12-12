// Dados da Casa do Arco (lote 15 da Rua de Olhão, Casal de Cambra): moradia isolada com 2 fogos (T2 no rés-do-chão + T3 no 1.º andar) em LSF.
// Fonte: orçamento-modelo MOD-ARCO-01 de 12/12/2026 (skill orcamento-lsf-obrasnet), sobre a planta de estudo v4; tabela de preços de 02/12/2026. Valores sem IVA, salvo indicação.

export const CAPITULOS = [
  { n: 1, nome: "Estaleiro", valor: 3000, inclui: "Mobilização, montagem do estaleiro e ligações provisórias" },
  { n: 2, nome: "Movimento de terras", valor: 2470.8, inclui: "Escavação e preparação da plataforma da casa" },
  { n: 3, nome: "Fundação", valor: 21767.7, inclui: "Laje de fundação em betão armado com isolamento e impermeabilização, e betonilha do rés-do-chão" },
  { n: 4, nome: "Estrutura LSF", valor: 116127.37, inclui: "Perfis de aço galvanizado dos 2 pisos, laje, cobertura, viga do portal, escada, montagem e projeto de execução" },
  { n: 5, nome: "Envolvente exterior", valor: 34220.72, inclui: "Isolamento térmico e ETICS (capoto) em toda a fachada, pano do arco em terracota, andaimes, pintura, soleiras e peitoris" },
  { n: 6, nome: "Cobertura", valor: 22929.0, inclui: "Telhado de 4 águas em telha cerâmica com beiral, caleiras e tubos de queda" },
  { n: 7, nome: "Pavimentos", valor: 18253.2, inclui: "Betonilha do 1.º andar, vinílico nas duas casas, cerâmico nas casas de banho e lavandarias (material até 15 €/m²) e rodapé" },
  { n: 8, nome: "Paredes interiores e tetos", valor: 55147.95, inclui: "Gesso cartonado, isolamento (também entre os dois fogos), tetos falsos com alheta, pintura e cerâmico nas casas de banho" },
  { n: 9, nome: "Caixilharias e serralharias", valor: 24905.17, inclui: "Janelas e portas de vidro com vidro duplo, vidros altos do portal, 10 estores térmicos, 2 portas de entrada e guarda da escada" },
  { n: 10, nome: "Carpintarias e escada", valor: 8218.95, inclui: "15 portas interiores, degraus da escada em madeira e móveis das casas de banho" },
  { n: 11, nome: "Louças", valor: 4500, inclui: "3 sanitas, 3 lavatórios, 2 bases de duche com resguardo e banheira" },
  { n: 12, nome: "Águas, esgotos e água quente", valor: 18000, inclui: "Redes de água e esgotos e kit solar térmico, um por fogo" },
  { n: 13, nome: "Eletricidade e ITED", valor: 18050.4, inclui: "Quadros, tomadas, iluminação e telecomunicações dos 2 fogos" },
  { n: 14, nome: "AVAC", valor: 7230.04, inclui: "Ar condicionado multi-split, um por fogo" },
  { n: 15, nome: "Entrada do portal", valor: 535.2, inclui: "Pavimento da entrada coberta do portal" },
  { n: 16, nome: "Limpeza e entrega", valor: 600, inclui: "Limpeza final de obra" },
] as const;

export const TOTAL_CASA = 355956.5; // sem IVA
export const PROJETO = 10000; // projeto, especialidades, licenciamento e topografia, sem IVA
export const IVA = 84170.0;
export const VALOR_GLOBAL = 450126.5; // casa + projeto, com IVA

// Marcos de pagamento (proposta; percentagens do valor global)
export const MARCOS = [
  { pct: 15, titulo: "Adjudicação: travas o preço", texto: "Sinal de 15%. Travamos o preço das tuas duas casas e arrancamos já o projeto de arquitetura, as especialidades e o licenciamento na câmara." },
  { pct: 20, titulo: "Início da obra", texto: "Com o projeto aprovado (e o crédito do banco, se precisares), arrancamos: terreno preparado e fundação." },
  { pct: 20, titulo: "Estrutura LSF montada", texto: "Os dois pisos, a laje e a cobertura em aço leve, nivelados e aparafusados." },
  { pct: 15, titulo: "Casa fechada", texto: "Telhado, janelas e fachada com ETICS: a casa já não apanha chuva." },
  { pct: 15, titulo: "Interiores", texto: "Redes de água e eletricidade dos dois fogos, paredes e tetos em gesso cartonado." },
  { pct: 10, titulo: "Acabamentos", texto: "Pavimentos, escada, portas interiores e louças instalados." },
  { pct: 5, titulo: "Entrega das chaves", texto: "Vistoria contigo, limpeza final e documentação entregue, para as duas casas." },
] as const;

// Cronograma da obra (semanas) com os capítulos que cada tarefa consome
export const TAREFAS = [
  { nome: "Estaleiro e terras", ini: 1, fim: 2, caps: [1, 2], cor: "#7c8796" },
  { nome: "Fundação", ini: 2, fim: 5, caps: [3], cor: "#9aa5b1" },
  { nome: "Estrutura LSF dos 2 pisos", ini: 6, fim: 11, caps: [4], cor: "#178FC6" },
  { nome: "Cobertura em telha", ini: 11, fim: 13, caps: [6], cor: "#3da9d4" },
  { nome: "Fachada ETICS", ini: 12, fim: 17, caps: [5], cor: "#5bbde0" },
  { nome: "Janelas e portas exteriores", ini: 13, fim: 15, caps: [9], cor: "#22c3a6" },
  { nome: "Redes: água, luz, AVAC", ini: 12, fim: 19, caps: [12, 13, 14], cor: "#a78bfa" },
  { nome: "Paredes e tetos", ini: 15, fim: 21, caps: [8], cor: "#F07D17" },
  { nome: "Pavimentos e escada", ini: 19, fim: 22, caps: [7], cor: "#f59e0b" },
  { nome: "Carpintarias, louças e portal", ini: 21, fim: 24, caps: [10, 11, 15], cor: "#eab308" },
  { nome: "Limpeza e entrega", ini: 25, fim: 26, caps: [16], cor: "#10b981" },
] as const;

export const SEMANAS = 26;

export const eur = (v: number) =>
  v.toLocaleString("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export const INCLUI = [
  "Projeto de arquitetura, especialidades, licenciamento e levantamento topográfico",
  "Fundação, estrutura LSF dos 2 pisos, laje e telhado de 4 águas em telha cerâmica com beiral",
  "Fachada com ETICS e o pano do arco em terracota",
  "Viga em aço do portal em arco",
  "Janelas e portas de vidro com vidro duplo, 10 estores térmicos e 2 portas de entrada",
  "Escada do T3 com degraus em madeira e guarda",
  "Paredes e tetos em gesso cartonado e pintura, com isolamento entre os dois fogos",
  "Pavimento vinílico e cerâmico nas casas de banho e lavandarias, com material até 15 €/m² (acima disso pagas só a diferença)",
  "Portas interiores e móveis das casas de banho",
  "Cozinhas: canalizações e pontos elétricos prontos para os móveis, nos dois fogos",
  "3 casas de banho: sanitas, lavatórios, 2 bases de duche com resguardo e banheira",
  "Redes de água, esgotos, eletricidade e telecomunicações de cada fogo, com ligação até 5 m da casa",
  "Quadros técnicos de eletricidade e caixas para os contadores de água, um por fogo",
  "Água quente com kit solar térmico e ar condicionado multi-split, um por fogo",
];

export const NAO_INCLUI = [
  "Terreno",
  "Lugares de estacionamento, muros, portões, caminhos e jardim (orçamentados conforme o terreno)",
  "Forro do beiral e do teto do portal em madeira (orçamentado na proposta)",
  "Chaminés decorativas do telhado (orçamentadas na proposta)",
  "Móveis de cozinha, bancadas e lava-loiças",
  "Eletrodomésticos (placa, forno, exaustor, frigorífico, máquinas)",
  "Roupeiros e closet (orçamentados à parte, se quiseres)",
  "Certificados energéticos (orçamentados na proposta)",
  "Percurso das redes a mais de 5 m da casa (orçamentado conforme o terreno)",
  "Ramais e ligação às redes públicas, feitos pelas entidades da região (água, saneamento, eletricidade), e as taxas da câmara",
  "Mobiliário e decoração",
];
