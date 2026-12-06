// Dados da página "Subir um piso" (Viral 08B, palavra PISO). Fonte: Orcamento_LSF_Viral08B_subir_um_piso_INTERNO.xlsx (06/12/2026),
// estimativa sobre a planta de estudo v2, tabela de preços de 02/12/2026. Valores sem IVA, salvo indicação.

// Piso novo em aço leve, completo
export const CAPITULOS = [
  { n: 1, nome: "Estaleiro", valor: 3000, inclui: "Montagem do estaleiro e ligações provisórias" },
  { n: 2, nome: "Estrutura LSF", valor: 58289.86, inclui: "Perfis de aço galvanizado das paredes, da laje do piso novo e da cobertura, estrutura da escada, montagem e projeto de execução" },
  { n: 3, nome: "Envolvente exterior", valor: 14716.48, inclui: "Isolamento térmico e ETICS (capoto) no piso novo, andaimes, pintura, soleiras e peitoris" },
  { n: 4, nome: "Cobertura", valor: 7504, inclui: "Cobertura plana em painel sanduíche, com platibanda, rufos e tubos de queda" },
  { n: 5, nome: "Pavimentos", valor: 8474.1, inclui: "Betonilha, vinílico nos quartos e no corredor, cerâmico na casa de banho (material até 15 €/m²) e rodapé" },
  { n: 6, nome: "Paredes interiores e tetos", valor: 20473.75, inclui: "Gesso cartonado, isolamento, tetos falsos, pintura e cerâmico na casa de banho" },
  { n: 7, nome: "Caixilharias e serralharias", valor: 13589, inclui: "Janelas e portas de vidro com vidro duplo, 6 estores térmicos e guarda da escada" },
  { n: 8, nome: "Carpintarias", valor: 3385.61, inclui: "5 portas interiores, degraus da escada em madeira e móvel da casa de banho" },
  { n: 9, nome: "Louças", valor: 1600, inclui: "Sanita, lavatório, base de duche e resguardo" },
  { n: 10, nome: "Águas e esgotos", valor: 5500, inclui: "Redes de água, esgotos e pluviais" },
  { n: 11, nome: "Eletricidade e ITED", valor: 7336.32, inclui: "Circuitos, tomadas, iluminação e telecomunicações do piso novo" },
  { n: 12, nome: "AVAC", valor: 3615.02, inclui: "Ar condicionado multi-split" },
  { n: 13, nome: "Limpeza e entrega", valor: 600, inclui: "Limpeza final de obra" },
] as const;

export const TOTAL_PISO = 148084.13; // construção do piso novo, sem IVA
export const PROJETO = 10000; // projeto, especialidades, licenciamento e levantamento da casa, sem IVA
export const IVA = 36359.35;
export const VALOR_PISO = 194443.48; // piso novo + projeto, com IVA

// Opção: remodelação do piso 0
export const CAPITULOS_P0 = [
  { n: 1, nome: "Divisórias novas", valor: 6150, inclui: "Paredes interiores novas em aço leve" },
  { n: 2, nome: "Fachada da casa existente", valor: 11276.6, inclui: "ETICS (capoto), andaimes, pintura, soleiras e peitoris" },
  { n: 3, nome: "Pavimentos e deck", valor: 7101, inclui: "Vinílico, cerâmico na casa de banho e lavandaria (material até 15 €/m²), rodapé e deck a sul" },
  { n: 4, nome: "Paredes interiores e tetos", valor: 10427.5, inclui: "Gesso cartonado, isolamento, tetos falsos, pintura e cerâmico na casa de banho" },
  { n: 5, nome: "Janelas, estores e porta de entrada", valor: 16003.83, inclui: "Caixilharia nova com vidro duplo, 6 estores térmicos e porta de entrada" },
  { n: 6, nome: "Carpintarias", valor: 1570.5, inclui: "3 portas interiores e móvel da casa de banho" },
  { n: 7, nome: "Louças", valor: 1600, inclui: "Sanita, lavatório, base de duche e resguardo" },
  { n: 8, nome: "Eletricidade e ITED", valor: 6877.8, inclui: "Instalação elétrica nova no piso 0" },
] as const;

export const TOTAL_P0 = 61007.24; // sem IVA
export const VALOR_P0 = 75038.9; // com IVA
export const VALOR_TUDO = 269482.39; // piso novo + projeto + remodelação do piso 0, com IVA

// Marcos de pagamento (proposta; percentagens do valor da tua proposta)
export const MARCOS = [
  { pct: 15, titulo: "Adjudicação: travas o preço", texto: "Sinal de 15%, depois da vistoria e da proposta para a tua casa. Travamos o preço e arrancamos o projeto de arquitetura, as especialidades e o licenciamento na câmara." },
  { pct: 20, titulo: "Início da obra", texto: "Com o projeto aprovado, montamos o estaleiro e preparamos a casa para receber o piso novo." },
  { pct: 20, titulo: "Estrutura LSF montada", texto: "Laje do piso novo, paredes e cobertura em aço leve, niveladas e aparafusadas." },
  { pct: 15, titulo: "Casa fechada", texto: "Cobertura, janelas e fachada com ETICS: o piso novo já não apanha chuva." },
  { pct: 15, titulo: "Interiores", texto: "Redes de água e eletricidade, paredes e tetos em gesso cartonado." },
  { pct: 10, titulo: "Acabamentos", texto: "Pavimentos, portas interiores, escada e louças instalados." },
  { pct: 5, titulo: "Entrega", texto: "Vistoria contigo, limpeza final e documentação entregue." },
] as const;

// Cronograma estimado do piso novo (semanas), com os capítulos que cada tarefa consome
export const TAREFAS = [
  { nome: "Estaleiro e preparação", ini: 1, fim: 2, caps: [1], cor: "#7c8796" },
  { nome: "Laje e estrutura LSF", ini: 3, fim: 6, caps: [2], cor: "#178FC6" },
  { nome: "Cobertura", ini: 6, fim: 8, caps: [4], cor: "#3da9d4" },
  { nome: "Fachada ETICS", ini: 7, fim: 12, caps: [3], cor: "#5bbde0" },
  { nome: "Janelas", ini: 8, fim: 10, caps: [7], cor: "#22c3a6" },
  { nome: "Redes: água, luz, AVAC", ini: 7, fim: 14, caps: [10, 11, 12], cor: "#a78bfa" },
  { nome: "Paredes e tetos", ini: 10, fim: 16, caps: [6], cor: "#F07D17" },
  { nome: "Pavimentos", ini: 14, fim: 17, caps: [5], cor: "#f59e0b" },
  { nome: "Carpintarias, escada e louças", ini: 16, fim: 19, caps: [8, 9], cor: "#eab308" },
  { nome: "Limpeza e entrega", ini: 19, fim: 20, caps: [13], cor: "#10b981" },
] as const;

export const SEMANAS = 20;

/** Curva S: percentagem acumulada do custo do piso novo no fim de cada semana. */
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
  "Projeto de arquitetura, especialidades e licenciamento, com levantamento da casa que já existe",
  "Estrutura em aço leve do piso novo: laje, paredes, cobertura plana e platibanda",
  "Fachada do piso novo com ETICS e pintura",
  "Janelas e portas de vidro com vidro duplo e estores térmicos",
  "Escada de dois lanços, com degraus em madeira e guarda",
  "Paredes e tetos em gesso cartonado e pintura",
  "Pavimento vinílico nos quartos e cerâmico na casa de banho, com material até 15 €/m² (acima disso pagas só a diferença)",
  "Portas interiores e móvel da casa de banho",
  "Casa de banho do piso novo: sanita, lavatório, base de duche e resguardo",
  "Redes de água, esgotos, eletricidade e telecomunicações do piso novo",
  "Ar condicionado multi-split",
];

export const NAO_INCLUI = [
  "Reforço das paredes, da estrutura ou das fundações da casa existente, se a vistoria o pedir",
  "Remoção do telhado antigo e transporte do entulho (orçamentados depois da vistoria)",
  "Demolições no piso 0 e abertura de vãos novos nas paredes existentes",
  "Remodelação do piso 0 (é a opção apresentada à parte)",
  "Ripado de madeira da fachada, pala da entrada e guardas em vidro das portas do piso novo (orçamentados na proposta)",
  "Banheira (orçamentada na proposta)",
  "Móveis de cozinha, bancada, lava-loiça e eletrodomésticos",
  "Roupeiros (orçamentados à parte, se quiseres)",
  "Produção de água quente: mantém-se a que a casa já tem",
  "Certificado energético (orçamentado na proposta)",
  "Muros, portões, caminhos e jardim",
  "Taxas da câmara e ligações às redes públicas",
  "Mobiliário e decoração",
];
