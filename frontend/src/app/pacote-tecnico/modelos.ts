// Pacote técnico de arquitetura (DWG editável, mapa de quantidades, memória, caderno de encargos) dos modelos virais.
// Preço decidido pelo Flaviano a 25/12/2026: 19,99 € em Portugal (IVA incluído), para qualquer modelo (antes 100 €, de 11/12/2026). No Brasil mantém-se R$ 100: ele não falou do valor em reais.
// A moeda decide-se no servidor pelo país do visitante (cabeçalho da Cloudflare), nunca pelo que a página envia.
export const PRODUTO = "pacote-tecnico";
export const PRECO = { eur: 1999, brl: 10000 } as const; // cêntimos
export type Moeda = keyof typeof PRECO;

export type Modelo = {
  id: string;
  codigo: string;
  nome: string;
  tipo: string;
  pagina: string;
  ficheiro: string; // ZIP na pasta privada do servidor (PACOTE_TEC_BASE_URL)
  tamanho: string;
  desenhos: string;
  itens?: string[]; // conteúdo próprio do pacote (HTML simples); sem isto, a oferta usa a lista-padrão
  formatos?: string; // ex.: "DWG, DXF, PDF, XLSX e CSV"
  lote: string; // caixa de compra: o lote para que a casa foi desenhada (só fora do Brasil, onde a medida pode ser outra)
  loteNota?: string; // o que vem a seguir; sem isto, usa-se LOTE_DIFERENTE
  semCad?: string; // quem não tem AutoCAD; sem isto, usa-se SEM_CAD
  resumo?: string; // o que vem além dos desenhos, numa frase (pagamento e email de entrega); sem isto, usa-se a lista-padrão
};

export const LOTE_DIFERENTE = "O teu é diferente? Mostra primeiro a planta grátis ao teu arquiteto. A adaptação não está incluída.";
export const SEM_CAD = "Sem AutoCAD, vês os desenhos em PDF.";

export const MODELOS: Record<string, Modelo> = {
  "casa-do-arco": {
    id: "casa-do-arco",
    lote: "Desenhada para um lote enviesado de 370 m², com cerca de 19,1 m de frente e 19,3 m de fundo.",
    loteNota: `O lote tem de permitir dois pisos e duas casas. ${LOTE_DIFERENTE}`,
    semCad: "Sem AutoCAD, vês os desenhos em PDF, mas as medidas interiores estão no DWG.",
    codigo: "OBN-PT-ARCO-T2T3",
    nome: "Casa do Arco",
    tipo: "moradia isolada com 2 fogos (T2 no rés-do-chão e T3 no 1.º andar), lote 15 da Rua de Olhão, Casal de Cambra",
    pagina: "/casa-do-arco",
    ficheiro: "OBN-PT-ARCO-T2T3_Pacote_Tecnico_v1.zip",
    tamanho: "16 MB",
    desenhos: "plantas do rés-do-chão e do 1.º andar, cobertura de 4 águas e alçados",
    itens: [
      "<b>Desenhos em DWG e DXF</b>, por camadas: plantas do rés-do-chão e do 1.º andar com cotas e mobiliário, cobertura de 4 águas e alçados",
      "<b>A estrutura em aço leve já desenhada</b>: painéis de parede do rés-do-chão e do 1.º andar, laje e cobertura, em DWG e em 11 folhas PDF",
      "<b>Aço por perfil e quadro de vãos de obra em Excel</b>: peças, metros e quilos de cada perfil, e as medidas de cada vão para o caixilheiro",
      "<b>Verificação da planta</b> pelo RGEU, compartimento a compartimento",
      "<b>Imagens 3D</b> da casa e da estrutura",
    ],
    formatos: "DWG, DXF, PDF, XLSX e CSV",
  },
  "casa-em-u": {
    id: "casa-em-u",
    lote: "Desenhada para um lote de 18 × 25 m.",
    codigo: "OBN-PT-CASAU-T3",
    nome: "Casa em U",
    tipo: "moradia T3 térrea com suíte, isolada, à volta de um pátio, lote de 18 × 25 m",
    pagina: "/casa-em-u",
    ficheiro: "OBN-PT-CASAU-T3_Pacote_Tecnico_v1.zip",
    tamanho: "8 MB",
    desenhos: "planta com cotas, implantação, cobertura, 4 alçados, 2 cortes e quadro de vãos",
    itens: [
      "<b>Desenhos em DWG e DXF</b>, por camadas: planta com cotas e mobiliário, implantação, cobertura, 4 alçados, 2 cortes e quadro de vãos",
      "<b>Os mesmos desenhos em PDF</b>, folha a folha (A3) e num só ficheiro",
      "<b>Mapa de quantidades em Excel</b>, com fórmulas: envias a várias construtoras, elas só preenchem os preços e comparas artigo a artigo",
      "<b>Quadro de vãos em Excel</b>, para o caixilheiro, e <b>memória descritiva</b>",
      "<b>Verificação da planta</b> pelo RGEU, compartimento a compartimento",
      "<b>Imagens 3D</b> da casa e as duas plantas de estudo (Portugal e Brasil)",
    ],
    formatos: "DWG, DXF, PDF, XLSX e CSV",
    resumo: "os mesmos desenhos em PDF, o mapa de quantidades e o quadro de vãos em Excel, a memória descritiva e a verificação da planta pelo RGEU",
  },
  "casa-em-c": {
    id: "casa-em-c",
    lote: "Desenhada para um lote de 15 × 25 m.",
    codigo: "OBN-PT-CASAC-T4",
    nome: "Casa em C",
    tipo: "moradia T4 isolada de 2 pisos, com pátio e terraço, lote de 15 × 25 m",
    pagina: "/casa-em-c",
    ficheiro: "OBN-PT-CASAC-T4_Pacote_Tecnico_v1.zip",
    tamanho: "10 MB",
    desenhos: "plantas dos pisos 0 e 1, implantação, cobertura e terraço, 4 alçados, 2 cortes e quadro de vãos",
    itens: [
      "<b>Desenhos em DWG e DXF</b>, por camadas: plantas dos pisos 0 e 1 com cotas e mobiliário, implantação, cobertura e terraço, 4 alçados, 2 cortes e quadro de vãos",
      "<b>Os mesmos desenhos em PDF</b>, folha a folha (A3) e num só ficheiro",
      "<b>Mapa de quantidades em Excel</b>, com fórmulas: envias a várias construtoras, elas só preenchem os preços e comparas artigo a artigo",
      "<b>Quadro de vãos em Excel</b>, para o caixilheiro, e <b>memória descritiva</b>",
      "<b>Verificação da planta</b> pelo RGEU, compartimento a compartimento",
      "<b>Imagens 3D</b> da casa e plantas 3D dos dois pisos",
    ],
    formatos: "DWG, DXF, PDF, XLSX e CSV",
  },
  "casa-serra": {
    id: "casa-serra",
    lote: "Desenhada para um lote de 10 × 30 m, encostada às casas dos dois lados.",
    loteNota: "A frente mínima é 10 m. Encostada só a um lado ou isolada, precisa de um lote mais largo e o teu arquiteto tem de rever os desenhos. Essa revisão não está incluída.",
    codigo: "OBN-PT-SERRA-T3",
    nome: "Casa Serra",
    tipo: "moradia T3 térrea em L, em banda, lote de 10 × 30 m",
    pagina: "/casa-serra",
    ficheiro: "OBN-PT-SERRA-T3_Pacote_Tecnico_v1.zip",
    tamanho: "9 MB",
    desenhos: "planta, implantação, cobertura, 4 alçados, 2 cortes, pormenores construtivos e quadro de vãos",
  },
  "moradia-t4-em-u": {
    id: "moradia-t4-em-u",
    lote: "Desenhada para um lote de 26 × 40 m.",
    codigo: "OBN-PT-T4U",
    nome: "Moradia T4 em U",
    tipo: "moradia T4 + escritório térrea em U, isolada, lote de 26 × 40 m",
    pagina: "/moradia-t4-em-u",
    ficheiro: "OBN-PT-T4U_Pacote_Tecnico_v1.zip",
    tamanho: "8,5 MB",
    desenhos: "planta, implantação, cobertura, 4 alçados, 2 cortes, pormenores construtivos e quadro de vãos",
  },
  "moradia-t3-em-l": {
    id: "moradia-t3-em-l",
    lote: "Desenhada para um lote de 20 × 34 m.",
    codigo: "OBN-PT-T3L",
    nome: "Moradia T3 em L",
    tipo: "moradia T3 térrea em L com pátio, isolada, lote de 20 × 34 m",
    pagina: "/moradia-t3-em-l",
    ficheiro: "OBN-PT-T3L_Pacote_Tecnico_v1.zip",
    tamanho: "6,4 MB",
    desenhos: "planta, implantação, cobertura, 4 alçados, 2 cortes, pormenores construtivos e quadro de vãos",
  },
};

export function moedaDoPais(pais: string | null | undefined): Moeda {
  return (pais || "").toUpperCase() === "BR" ? "brl" : "eur";
}

export function precoTexto(m: Moeda) {
  return m === "brl" ? "R$ 100" : "19,99 €";
}
