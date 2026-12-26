import { token } from "./mapaFunil";

// Casa em O, modo "só planta": um email com as duas plantas e mais nada. Sem pacote, sem preço e sem emails agendados.
// Fica fora de PLANTAS (plantaFunil.ts) de propósito: entrar lá criava /planta/casa-em-o com a oferta do pacote e os três emails seguintes.
const SITE = "https://casaslsf.com";
export const PAGINA_CASA_EM_O = `${SITE}/casa-em-o`;
// INTERRUPTOR da caixa "Quero também receber novidades". Desligado: a caixa não aparece e o servidor não lê, não cria nem muda contactos.
// Só ligar (true) depois de: haver espaço para contactos no Resend, criar lá a propriedade abaixo, e provar que quem saiu não volta a ficar ativo.
export const NOVIDADES_LIGADAS = false;
// Propriedade do contacto no Resend com a data do sim às novidades.
export const PROPRIEDADE_NOVIDADES = "novidades_casa_em_o";

const PT = `${SITE}/casa-em-o/planta-casa-em-o-portugal.jpg`;
const BR = `${SITE}/casa-em-o/planta-casa-em-o-brasil.jpg`;

export function emailPlantasCasaEmO(email: string) {
  const sair = `${SITE}/api/planta/sair?e=${encodeURIComponent(email)}&t=${token(email)}`;
  const p = (x: string) => `<p style="margin:0 0 16px">${x}</p>`;
  const lista = (xs: string[]) => `<ul style="margin:0 0 16px;padding-left:20px">${xs.map((x) => `<li style="margin:0 0 8px">${x}</li>`).join("")}</ul>`;
  const botao = (texto: string, link: string) => `<p style="margin:0 0 12px"><a href="${link}" style="background:#f07d17;color:#1c0e00;font-weight:bold;padding:14px 22px;border-radius:6px;text-decoration:none;display:inline-block">${texto}</a></p>`;

  const abertura = "Aqui estão as duas plantas da Casa em O, com as áreas de cada divisão e as distâncias ao limite do lote. São imagens, não ficheiros editáveis:";
  const plantas = [
    "Portugal, para um lote de 18 × 25 m, com a rua a norte",
    "Brasil, para um lote de 15 × 25 m, com a rua a sul. Está virada porque lá o sol do meio-dia fica a norte na maior parte do ano",
  ];
  const resto = [
    "Uma coisa que a planta não diz: em Portugal, no inverno, o pátio fica à sombra. Ao meio-dia de 21 de dezembro, ela cobre o pátio e sobe cerca de 1,2 m no vidro da sala. É uma estimativa nossa.",
    "As plantas não trazem preços, nem da casa nem da piscina. A piscina é só desenho.",
    "São plantas de estudo, sem revisão de arquiteto. Não estão aprovadas nem licenciadas. Mostra-as ao teu arquiteto e confirma as regras do teu lote.",
  ];

  return {
    assunto: "As plantas da Casa em O",
    html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;background:#ffffff;color:#222;font-size:16px;line-height:1.55">
<div style="padding:22px">${p("Olá,")}${p(abertura)}${lista(plantas)}${botao("Descarregar a planta de Portugal", PT)}${botao("Descarregar a planta do Brasil", BR)}
<div style="height:12px"></div>${resto.map(p).join("")}
<p style="margin:24px 0 0">OBRASNET</p></div>
<div style="padding:14px 22px;color:#666;font-size:12px;border-top:1px solid #eee">Recebes este email porque pediste as plantas em casaslsf.com. <a href="${sair}" style="color:#666">Não quero receber mais</a>.</div></div>`,
    texto: [
      "Olá,", abertura, plantas.map((x) => `- ${x}`).join("\n"),
      `Descarregar a planta de Portugal: ${PT}\nDescarregar a planta do Brasil: ${BR}`,
      ...resto, "OBRASNET", `Não quero receber mais: ${sair}`,
    ].join("\n\n"),
  };
}
