// Pacote técnico de arquitetura (DWG editável, mapa de quantidades, memória, caderno de encargos) dos modelos virais.
// Preço decidido pelo Flaviano a 11/12/2026: 100 € em Portugal (IVA incluído) e R$ 100 no Brasil, para qualquer modelo.
// A moeda decide-se no servidor pelo país do visitante (cabeçalho da Cloudflare), nunca pelo que a página envia.
export const PRODUTO = "pacote-tecnico";
export const PRECO = { eur: 10000, brl: 10000 } as const; // cêntimos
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
};

export const MODELOS: Record<string, Modelo> = {
  "casa-serra": {
    id: "casa-serra",
    codigo: "OBN-PT-SERRA-T3",
    nome: "Casa Serra",
    tipo: "moradia T3 térrea em L, em banda, lote de 10 × 30 m",
    pagina: "/casa-serra",
    ficheiro: "OBN-PT-SERRA-T3_Pacote_Tecnico_v1.zip",
    tamanho: "9 MB",
    desenhos: "planta, implantação, cobertura, 4 alçados, 2 cortes, pormenores construtivos e quadro de vãos",
  },
};

export function moedaDoPais(pais: string | null | undefined): Moeda {
  return (pais || "").toUpperCase() === "BR" ? "brl" : "eur";
}

export function precoTexto(m: Moeda) {
  return m === "brl" ? "R$ 100" : "100 €";
}
