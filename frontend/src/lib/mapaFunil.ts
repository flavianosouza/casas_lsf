import { createHmac } from "crypto";
import { Resend } from "resend";

// Funil do mapa grátis: a pessoa deixa o email, recebe o mapa do concelho na hora
// e mais 3 emails (dia 1, 3 e 5) que levam ao guia de 19,99 €.
// Os 3 emails ficam agendados no Resend; se a pessoa comprar o guia, o webhook do Stripe cancela-os.

export type Concelho = "cascais" | "sintra" | "sesimbra" | "vila-franca-de-xira" | "palmela";

type Dados = {
  nome: string;
  mapaTitulo: string;
  ficheiro: string;
  facto: string;
  dica: string;
  perguntas: [string, string, string];
  traz: string[];
};

export const CONCELHOS: Record<Concelho, Dados> = {
  cascais: {
    nome: "Cascais",
    mapaTitulo: "o mapa das zonas do PDM de Cascais",
    ficheiro: "/lotes-cascais/mapa-zonas-pdm-cascais-obrasnet.jpg",
    dica: "antes de olhares para o preço, vê a cor do terreno no mapa. É a cor que decide se a câmara te deixa construir e quanto.",
    facto: "Em Cascais, um terreno de 301 m² pode ficar com quase 30 m² a menos para casa, pátio e piscina do que um de 300 m². A parte do terreno que tem de ficar permeável sobe de escalão, e o anúncio não diz nada disto.",
    perguntas: ["Que cor tem o terreno no PDM?", "Quantos pisos tem a tua rua?", "Está numa área de proteção do Parque Natural?"],
    traz: ["o mapa das zonas e o do Parque Natural", "o que a câmara deixa construir em cada cor", "as 8 armadilhas", "as perguntas a fazer antes do sinal", "os documentos oficiais, com os artigos que contam marcados a amarelo"],
  },
  sintra: {
    nome: "Sintra",
    mapaTitulo: "o mapa das zonas do PDM de Sintra",
    ficheiro: "/lotes-sintra/mapa-zonas-pdm-sintra-obrasnet.jpg",
    dica: "antes de olhares para o preço, vê a cor do terreno no mapa: às riscas é solo urbano, de cor lisa é solo rústico. É a cor que decide se a câmara te deixa construir e quanto.",
    facto: "«Urbanizável» nem sequer é uma categoria do PDM de Sintra. Se o anúncio usa a palavra, pergunta em que categoria está o terreno: é isso que decide se podes construir e quanto.",
    perguntas: ["É urbano ou rústico?", "Quantos pisos tem a tua rua?", "Precisas de 2 hectares?"],
    traz: ["o mapa das zonas do PDM", "o que podes construir em cada cor", "as regras dos bairros e do solo rústico", "as 8 armadilhas", "as perguntas antes do sinal", "os documentos oficiais"],
  },
  sesimbra: {
    nome: "Sesimbra",
    mapaTitulo: "o mapa dos lotes de Sesimbra",
    ficheiro: "/lotes-sesimbra/mapa-lotes-sesimbra-obrasnet.jpg",
    dica: "procura o quarteirão do lote que estás a ver e repara de que lado da rua fica e onde bate o sol. Dois lotes ao mesmo preço podem ter sol muito diferente.",
    facto: "Numa AUGI pagas a tua parte das ruas, da água e dos esgotos, e a lei põe uma hipoteca sobre o lote para o garantir. Nada disto vem no anúncio do terreno.",
    perguntas: ["É AUGI?", "É um lote HC2, que obriga a pelo menos 2 apartamentos?", "Quanto deixa construir?"],
    traz: ["as regras de cada zona", "os 473 lotes da Ribeira do Marchante, com o sol de cada um", "as 8 armadilhas", "as 15 perguntas antes do sinal", "os 23 documentos oficiais"],
  },
  "vila-franca-de-xira": {
    nome: "Vila Franca de Xira",
    mapaTitulo: "o mapa das zonas do PDM de Vila Franca de Xira",
    ficheiro: "/lotes-vila-franca-de-xira/mapa-zonas-pdm-vila-franca-de-xira-obrasnet.jpg",
    dica: "antes de olhares para o preço, vê a cor do terreno no mapa. É a cor que decide se a câmara te deixa construir e quanto.",
    facto: "Desde novembro de 2024, nas zonas de cheia de perigo médio, alto ou muito alto de Vila Franca de Xira, já não se constrói de novo. Há terrenos à venda nessas zonas, e o anúncio não o diz.",
    perguntas: ["Está numa zona de cheia?", "O «urbanizável» depende de um plano?", "Há obras da AUGI por pagar?"],
    traz: ["o mapa das zonas do PDM e o das zonas de cheia", "o que podes construir em cada cor", "as 8 armadilhas", "as perguntas antes do sinal", "os documentos oficiais"],
  },
  palmela: {
    nome: "Palmela",
    mapaTitulo: "o mapa das zonas do PDM de Palmela",
    ficheiro: "/lotes-palmela/mapa-zonas-pdm-palmela-obrasnet.jpg",
    dica: "antes de olhares para o preço, vê em que zona cai o terreno. Em Palmela só há quatro zonas onde o plano admite uma casa; em todas as outras, não há casa nenhuma.",
    facto: "O PDM de Palmela mudou a 11 de agosto de 2026, mas a carta oficial que toda a gente consulta na internet ainda serve o plano de 1997. Ainda mostra terrenos como «urbanizável», uma classe que já não existe. Quem compara o anúncio com essa carta está a comparar com um plano revogado.",
    perguntas: ["Em que zona cai o terreno no plano novo?", "A rua tem água pública?", "Quantos metros de frente tem para a rua?"],
    traz: ["o mapa das 146 zonas onde o plano admite casa", "a área mínima e a construção permitida em cada uma", "a conta da frente de rua, que é o que decide o tamanho da casa", "as regras do destaque, que travam quem quer dividir", "as perguntas antes do sinal e o modelo do pedido de informação prévia", "os documentos oficiais, com os artigos que contam marcados a amarelo"],
  },
};

// Grupo "Mapa dos lotes" no Resend (criado a 14/12/2026).
export const SEGMENTO_MAPA = "247541bb-0e27-4c2a-8318-646c9ae40dda";

export const ehConcelho = (x: string): x is Concelho => x in CONCELHOS;

const SITE = "https://casaslsf.com";
const DE = "Flaviano · OBRASNET <leads@casaslsf.com>";
export const MARCA_ASSUNTO = "​"; // carácter invisível no fim do assunto: marca os emails deste funil
const esc = (x: string) => x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] as string));

export function token(email: string) {
  return createHmac("sha256", process.env.RESEND_API_KEY || "obrasnet").update("sair:" + email.toLowerCase()).digest("hex").slice(0, 24);
}

function guia(c: Concelho, e: string) {
  return `${SITE}/lotes-${c}?utm_source=email&utm_campaign=mapa_seq&utm_content=${e}#comprar`;
}

function corpo(paragrafos: string[], botao: { texto: string; link: string } | null, email: string) {
  const sair = `${SITE}/api/mapa/sair?e=${encodeURIComponent(email)}&t=${token(email)}`;
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#222;font-size:16px;line-height:1.55">
<div style="background:#1B2A4A;color:#fff;padding:16px 22px;font-weight:bold;font-size:17px">OBRASNET · Casas LSF</div>
<div style="padding:22px">${paragrafos.map((p) => `<p style="margin:0 0 16px">${p}</p>`).join("")}
${botao ? `<p style="margin:26px 0"><a href="${esc(botao.link)}" style="background:#F5A623;color:#1B2A4A;font-weight:bold;padding:14px 22px;border-radius:6px;text-decoration:none;display:inline-block">${esc(botao.texto)}</a></p>` : ""}
<p style="margin:24px 0 0">Flaviano Souza<br><span style="color:#666">OBRASNET · casas em LSF na Grande Lisboa desde 2016<br>WhatsApp 930 423 456</span></p></div>
<div style="padding:14px 22px;color:#999;font-size:12px;border-top:1px solid #eee">Recebes este email porque pediste o mapa em casaslsf.com. <a href="${sair}" style="color:#999">Não quero receber mais</a>.</div></div>`;
}

export function mensagens(c: Concelho, nomePessoa: string, email: string) {
  const d = CONCELHOS[c];
  const ola = nomePessoa ? `Olá ${esc(nomePessoa)},` : "Olá,";
  const lista = (xs: string[]) => `<ul style="margin:0;padding-left:20px">${xs.map((x) => `<li style="margin:0 0 6px">${esc(x)}</li>`).join("")}</ul>`;
  return [
    {
      dia: 0,
      assunto: `O teu mapa de ${d.nome}`,
      html: corpo([
        ola,
        `Aqui está ${esc(d.mapaTitulo)}, como pediste. Abre no computador ou amplia no telemóvel e procura a zona do terreno que estás a ver.`,
        `Uma dica para começares: ${esc(d.dica)}`,
        `Nos próximos dias mando-te mais três emails curtos com o que costuma correr mal na compra de um lote em ${esc(d.nome)}.`,
      ], { texto: "Descarregar o mapa", link: SITE + d.ficheiro }, email),
    },
    {
      dia: 1,
      assunto: `O que o anúncio do terreno em ${d.nome} não te diz`,
      html: corpo([
        ola,
        esc(d.facto),
        `É por isto que dois terrenos com o mesmo preço podem dar casas muito diferentes. E é o tipo de coisa que só se descobre depois do sinal, quando já não há volta.`,
        `No guia dos lotes de ${esc(d.nome)} explicamos isto zona a zona, em português simples.`,
      ], { texto: `Ver o guia de ${d.nome}`, link: guia(c, "e2") }, email),
    },
    {
      dia: 3,
      assunto: "3 perguntas antes de dares sinal",
      html: corpo([
        ola,
        `Se estás a ver um terreno em ${esc(d.nome)}, faz estas três perguntas antes de pagar o sinal:`,
        lista(d.perguntas),
        `Se o vendedor ou a imobiliária não souber responder, não é bom sinal. As respostas estão no PDM e nos documentos da câmara, mas são centenas de páginas.`,
        `Nós lemo-las por ti. O guia traz:`,
        lista(d.traz),
      ], { texto: "Quero o guia por 19,99 €", link: guia(c, "e3") }, email),
    },
    {
      dia: 5,
      assunto: `Último email sobre os lotes de ${d.nome}`,
      html: corpo([
        ola,
        `Este é o último email desta série.`,
        `Um sinal num terreno custa milhares de euros, e podes perdê-lo se depois descobrires que ali não podes construir a casa que querias. O guia dos lotes de ${esc(d.nome)} custa 19,99 € e lês numa noite.`,
        `Pagas com MB WAY, cartão ou Multibanco e descarregas logo: o PDF e os documentos oficiais.`,
        `Se tiveres uma dúvida antes de comprar, responde a este email ou manda mensagem no WhatsApp para o 930 423 456.`,
      ], { texto: "Comprar o guia por 19,99 €", link: guia(c, "e4") }, email),
    },
  ];
}

// Hora de envio dos emails seguintes: N dias depois, às 19:00 UTC (19 h em Lisboa no inverno, 20 h no verão).
export function quando(dias: number) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + dias);
  d.setUTCHours(19, 0, 0, 0);
  if (d.getTime() - Date.now() < 6 * 3600e3) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString();
}

// Cancela os emails do funil ainda agendados para este endereço (compra feita ou pedido para sair).
export async function cancelarFunil(email: string, marcas: string[] = [MARCA_ASSUNTO]) {
  const key = process.env.RESEND_API_KEY;
  if (!key || !email) return 0;
  const resend = new Resend(key);
  const alvo = email.trim().toLowerCase();
  let n = 0;
  let after: string | undefined;
  for (let pag = 0; pag < 5; pag++) {
    const r = await resend.emails.list({ limit: 100, ...(after ? { after } : {}) } as never);
    const lista = r.data?.data || [];
    for (const m of lista) {
      if (m.last_event === "scheduled" && marcas.some((x) => m.subject.endsWith(x)) && m.to.some((t) => t.toLowerCase() === alvo)) {
        await resend.emails.cancel(m.id).then(() => n++).catch(() => {});
      }
    }
    if (!r.data?.has_more || !lista.length) break;
    after = lista[lista.length - 1].id;
  }
  return n;
}
