import { MODELOS } from "@/app/pacote-tecnico/modelos";
import { token } from "./mapaFunil";

// Funil da planta grátis: a pessoa deixa o email, recebe a planta do modelo na hora
// e mais 3 emails (dia 1, 3 e 5) que levam ao pacote técnico em DWG. Os emails não dizem preço nenhum (ordem do Flaviano, 14/12/2026): a página mostra o valor na moeda certa a cada pessoa.
// Os 3 emails ficam agendados no Resend; se a pessoa comprar o pacote, o webhook do Stripe cancela-os.
// Todos os textos e números vêm das páginas dos modelos e da oferta do pacote técnico.

export type ModeloPlanta = "t3-em-l" | "t4-em-u" | "casa-serra" | "casa-do-arco" | "casa-em-c" | "casa-em-u";

type Dados = {
  nome: string; // "a casa em L"
  nomeCurto: string; // para assuntos e botões
  pacote: string; // id em MODELOS (pacote técnico)
  pagina: string;
  ficheiro: string;
  titulo: string;
  texto: string;
  img: string; w: number; h: number; alt: string;
  porque: [string, string][];
  nota: string;
  amostras: [string, string][];
};

export const PLANTAS: Record<ModeloPlanta, Dados> = {
  "t3-em-l": {
    nome: "a casa em L",
    nomeCurto: "casa em L",
    pacote: "moradia-t3-em-l",
    pagina: "/moradia-t3-em-l",
    ficheiro: "/moradia-t3-em-l/planta-moradia-t3-em-l-obrasnet.jpg",
    titulo: "A planta da casa em L, grátis no teu email",
    texto: "T3 térrea em L, com o pátio aberto a sul e abrigado do vento norte, num lote de 20 × 34 m. Recebes a planta com as áreas de cada divisão.",
    img: "/moradia-t3-em-l/planta.webp", w: 1200, h: 2133,
    alt: "Planta da moradia T3 em L com pátio, com as áreas de cada divisão",
    porque: [
      ["Sala e cozinha viradas ao pátio, a sul.", "Abres o vidro e a sala continua lá fora, com sol no inverno."],
      ["A nascente, os três quartos.", "Acordas com luz e à tarde estão frescos."],
      ["A garagem do lado da rua.", "Entra-se de carro sem atravessar o jardim, e a casa fecha o pátio ao vento norte."],
    ],
    nota: "Se o teu terreno tem outra orientação, a planta roda-se e adapta-se a ele.",
    amostras: [["/pacote-tecnico/moradia-t3-em-l-planta.webp", "Planta cotada (A01)"], ["/pacote-tecnico/moradia-t3-em-l-alcados.webp", "Alçados (A04)"], ["/pacote-tecnico/moradia-t3-em-l-cortes.webp", "Cortes (A05)"], ["/pacote-tecnico/moradia-t3-em-l-pormenores.webp", "Pormenores construtivos (A06)"]],
  },
  "t4-em-u": {
    nome: "a casa em U",
    nomeCurto: "casa em U",
    pacote: "moradia-t4-em-u",
    pagina: "/moradia-t4-em-u",
    ficheiro: "/moradia-t4-em-u/planta-moradia-t4-em-u-obrasnet.jpg",
    titulo: "A planta da casa em U, grátis no teu email",
    texto: "T4 com escritório, térrea, à volta de um pátio com piscina aberto a sul, num lote de 26 × 40 m. Recebes a planta com as áreas de cada divisão.",
    img: "/moradia-t4-em-u/planta.webp", w: 1200, h: 2133,
    alt: "Planta da moradia T4 em U com pátio, com as áreas de cada divisão",
    porque: [
      ["A sala ao centro, virada ao pátio.", "O U abre a sul: a sala tem luz o dia inteiro e continua lá fora."],
      ["Uma ala para os pais, outra para os filhos.", "De manhã o sol entra numa ala, à tarde na outra."],
      ["A casa corta o vento norte.", "O pátio fica abrigado e todas as divisões abrem para ele. A garagem fica do lado da rua."],
    ],
    nota: "Se o teu terreno tem outra orientação, a planta roda-se e adapta-se a ele.",
    amostras: [["/pacote-tecnico/moradia-t4-em-u-planta.webp", "Planta cotada (A01)"], ["/pacote-tecnico/moradia-t4-em-u-alcados.webp", "Alçados (A04)"], ["/pacote-tecnico/moradia-t4-em-u-cortes.webp", "Cortes (A05)"], ["/pacote-tecnico/moradia-t4-em-u-pormenores.webp", "Pormenores construtivos (A06)"]],
  },
  "casa-serra": {
    nome: "a Casa Serra",
    nomeCurto: "Casa Serra",
    pacote: "casa-serra",
    pagina: "/casa-serra",
    ficheiro: "/casa-serra/planta-casa-serra-obrasnet.jpg",
    titulo: "A planta da Casa Serra, grátis no teu email",
    texto: "T3 térrea em L, com o pátio e a piscina a sul, num lote de 10 m de frente. Recebes a planta com as áreas de cada divisão.",
    img: "/casa-serra/planta.webp", w: 1200, h: 2133,
    alt: "Planta da Casa Serra, moradia T3 em L com pátio, com as áreas de cada divisão",
    porque: [
      ["A casa encosta aos dois lados do lote.", "Não se perde nenhuma faixa lateral: sobra um pátio de 5 m de largura por 12,5 m, virado a sul."],
      ["Sala a sul, quartos a nascente.", "A sala abre 4 m de vidro para o pátio. Os três quartos acordam com sol e à tarde estão frescos."],
      ["Telhado em dente de serra.", "Os vidros altos, virados a norte, dão luz ao corredor e aos quartos sem deixar entrar o calor."],
    ],
    nota: "Esta planta serve em rua de moradias em banda, e cada câmara tem as suas regras.",
    amostras: [["/pacote-tecnico/casa-serra-planta.webp", "Planta cotada (A01)"], ["/pacote-tecnico/casa-serra-alcados.webp", "Alçados (A04)"], ["/pacote-tecnico/casa-serra-cortes.webp", "Cortes (A05)"], ["/pacote-tecnico/casa-serra-pormenores.webp", "Pormenores construtivos (A06)"]],
  },
  "casa-do-arco": {
    nome: "a Casa do Arco",
    nomeCurto: "Casa do Arco",
    pacote: "casa-do-arco",
    pagina: "/casa-do-arco",
    ficheiro: "/casa-do-arco/planta-casa-do-arco-obrasnet.jpg",
    titulo: "A planta da Casa do Arco, grátis no teu email",
    texto: "Duas casas num lote de 370 m²: um T2 com jardim no rés-do-chão e um T3 no 1.º andar, com entrada e escada próprias. Recebes a planta com as áreas de cada divisão.",
    img: "/casa-do-arco/planta.webp", w: 1200, h: 2437,
    alt: "Planta da Casa do Arco: T2 no rés-do-chão e T3 no 1.º andar, com as áreas de cada divisão",
    porque: [
      ["O T2 do rés-do-chão, com jardim, fica para ti.", "Sai direto para o jardim a nascente."],
      ["O T3 de cima tem porta e escada próprias.", "Entra pelo portal: serve para arrendar ou para a família, sem passar pela casa de baixo."],
      ["Todos os quartos ficam a nascente.", "Acordam com sol e à tarde estão frescos."],
      ["A fachada para a rua é simétrica.", "Os quartos viram-se para o jardim, longe do barulho, e o portal em arco de 4,46 m protege as duas portas de entrada."],
    ],
    nota: "Esta casa precisa de um lote onde o alvará ou o PDM deixe fazer dois pisos e dois fogos, e cada câmara tem as suas regras.",
    amostras: [["/pacote-tecnico/casa-do-arco-paineis-rc.webp", "Painéis de parede do rés-do-chão (E03)"], ["/pacote-tecnico/casa-do-arco-laje.webp", "Laje do 1.º andar (E04)"], ["/pacote-tecnico/casa-do-arco-portal.webp", "Viga do portal em arco (E06)"], ["/pacote-tecnico/casa-do-arco-cobertura.webp", "Cobertura de 4 águas (E07)"]],
  },
  "casa-em-c": {
    nome: "a Casa em C",
    nomeCurto: "Casa em C",
    pacote: "casa-em-c",
    pagina: "/casa-em-c",
    ficheiro: "/casa-em-c/planta-casa-em-c-obrasnet.jpg",
    titulo: "A planta da Casa em C, grátis no teu email",
    texto: "Moradia T4 isolada de dois pisos à volta de um pátio, num lote de 15 × 25 m: sala virada a sul, 3,25 m livres de cada lado e nenhuma janela de quarto ou de sala virada ao vizinho. Recebes a planta com as áreas de cada divisão.",
    img: "/casa-em-c/planta.webp", w: 1200, h: 1384,
    alt: "Planta da Casa em C: piso 0 com entrada, escritório, sala e cozinha, e piso 1 com 3 quartos e terraço, com as áreas de cada divisão",
    porque: [
      ["O sol.", "A sala abre a sul, para o jardim, e do outro lado para o pátio. A pala faz sombra no verão e deixa o sol entrar no inverno."],
      ["O vizinho.", "3,25 m de cada lado e nenhuma janela de quarto ou de sala virada ao vizinho. As únicas janelas de lado ficam no pátio, a mais de 7 m do muro."],
      ["O espaço.", "172 m² de construção com menos de 30% de implantação: sobra jardim à frente, atrás e dos dois lados."],
      ["O bónus.", "O telhado da frente é um terraço, com saída pelo piso de cima."],
    ],
    nota: "Os afastamentos e a área de implantação mudam de câmara para câmara.",
    amostras: [["/pacote-tecnico/casa-em-c-planta-piso-0.webp", "Planta do piso 0, com cotas (A01)"], ["/pacote-tecnico/casa-em-c-planta-piso-1.webp", "Planta do piso 1 e terraço (A02)"], ["/pacote-tecnico/casa-em-c-alcados.webp", "Alçados norte e sul (A05)"], ["/pacote-tecnico/casa-em-c-cortes.webp", "Cortes A-A e B-B (A07)"]],
  },
  "casa-em-u": {
    nome: "a Casa em U térrea",
    nomeCurto: "Casa em U térrea",
    pacote: "casa-em-u",
    pagina: "/casa-em-u",
    ficheiro: "/casa-em-u/plantas-casa-em-u-obrasnet.pdf",
    titulo: "As duas plantas da Casa em U, grátis no teu email",
    texto: "Moradia T3 térrea com suíte, à volta de um pátio aberto a sul: 135 m² num só piso e 3 m livres de cada lado. Recebes a planta de Portugal (lote de 18 × 25 m) e a do Brasil (lote de 15 × 25 m), com as áreas de cada divisão.",
    img: "/casa-em-u/planta.webp", w: 1200, h: 1517,
    alt: "Planta da Casa em U térrea: ala da suíte, ala dos dois quartos e, ao centro, sala, jantar e cozinha à volta do pátio, com as áreas de cada divisão",
    porque: [
      ["O sol.", "O U abre a sul e o pátio tem luz o dia inteiro. O corredor fica do lado do poente e protege os quartos do calor da tarde."],
      ["O vizinho.", "3 m de cada lado e nenhuma janela de quarto, sala ou cozinha virada ao vizinho. Nas fachadas laterais só há janelas de corredor, hall, lavandaria e casa de banho."],
      ["O espaço.", "Com o meio vazio parece que se perde área, mas é ao contrário: cada divisão ganha uma frente para o exterior."],
      ["O ar.", "A sala e a cozinha têm janelas frente a frente, para o pátio e para a rua: o ar atravessa a casa."],
    ],
    nota: "O ficheiro traz as duas plantas: a de Portugal e a do Brasil, virada, porque lá o sol do meio-dia está a norte. Os afastamentos e a área de implantação mudam de câmara para câmara.",
    amostras: [["/pacote-tecnico/casa-em-u-planta.webp", "Planta com cotas (A01)"], ["/pacote-tecnico/casa-em-u-cobertura.webp", "Cobertura (A03)"], ["/pacote-tecnico/casa-em-u-alcados.webp", "Alçados norte e sul (A04)"], ["/pacote-tecnico/casa-em-u-cortes.webp", "Cortes A-A e B-B (A06)"]],
  },
};

export const ehModeloPlanta = (x: string): x is ModeloPlanta => x in PLANTAS;

const SITE = "https://casaslsf.com";
export const MARCA_PLANTA = "\u200c"; // carácter invisível no fim do assunto: marca os emails deste funil (diferente da marca do mapa)
const esc = (x: string) => x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] as string));
const semTags = (x: string) => x.replace(/<[^>]+>/g, "");

// O que o pacote de cada modelo traz: a mesma lista que está na oferta da página.
const PADRAO = (desenhos: string) => [
  `Desenhos em DWG e DXF editáveis: ${desenhos}`,
  "Os mesmos desenhos em PDF, folha a folha e num só ficheiro",
  "Mapa de quantidades em Excel, com fórmulas: envias a várias construtoras, elas só preenchem os preços e comparas artigo a artigo",
  "Mapa de materiais, memória descritiva e caderno de encargos",
  "Imagens 3D da casa",
];
export function conteudoPacote(m: ModeloPlanta) {
  const p = MODELOS[PLANTAS[m].pacote];
  return p.itens ? p.itens.map(semTags) : PADRAO(p.desenhos);
}

function pacote(m: ModeloPlanta, e: string) {
  return `${SITE}${PLANTAS[m].pagina}?utm_source=email&utm_campaign=planta_seq&utm_content=${e}#pacote`;
}

function corpo(paragrafos: string[], botao: { texto: string; link: string } | null, email: string) {
  const sair = `${SITE}/api/planta/sair?e=${encodeURIComponent(email)}&t=${token(email)}`;
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#222;font-size:16px;line-height:1.55">
<div style="background:#1B2A4A;color:#fff;padding:16px 22px;font-weight:bold;font-size:17px">OBRASNET · Casas LSF</div>
<div style="padding:22px">${paragrafos.map((p) => `<p style="margin:0 0 16px">${p}</p>`).join("")}
${botao ? `<p style="margin:26px 0"><a href="${esc(botao.link)}" style="background:#F5A623;color:#1B2A4A;font-weight:bold;padding:14px 22px;border-radius:6px;text-decoration:none;display:inline-block">${esc(botao.texto)}</a></p>` : ""}
<p style="margin:24px 0 0">Flaviano Souza<br><span style="color:#666">OBRASNET · casas em LSF na Grande Lisboa desde 2016<br>WhatsApp 930 423 456</span></p></div>
<div style="padding:14px 22px;color:#999;font-size:12px;border-top:1px solid #eee">Recebes este email porque pediste a planta em casaslsf.com. <a href="${sair}" style="color:#999">Não quero receber mais</a>.</div></div>`;
}

export function mensagensPlanta(m: ModeloPlanta, nomePessoa: string, email: string) {
  const d = PLANTAS[m];
  const ola = nomePessoa ? `Olá ${esc(nomePessoa)},` : "Olá,";
  const lista = (xs: string[]) => `<ul style="margin:0;padding-left:20px">${xs.map((x) => `<li style="margin:0 0 8px">${x}</li>`).join("")}</ul>`;
  return [
    {
      dia: 0,
      assunto: `A planta d${d.nome}`,
      html: corpo([
        ola,
        `Aqui está a planta d${esc(d.nome)}, como pediste, com as áreas de cada divisão. Abre no computador ou amplia no telemóvel.`,
        `É uma planta de estudo, sem revisão de arquiteto. ${esc(d.nota)}`,
        `Nos próximos dias mando-te mais três emails curtos sobre esta casa: porque é que a planta funciona e como a podes levar ao teu arquiteto.`,
      ], { texto: "Descarregar a planta", link: SITE + d.ficheiro }, email),
    },
    {
      dia: 1,
      assunto: `Porque é que a planta d${d.nome} funciona`,
      html: corpo([
        ola,
        `Numa planta, o que conta é o sítio onde fica cada divisão. N${esc(d.nome)} foi assim que se decidiu:`,
        lista(d.porque.map(([t, x]) => `<b>${esc(t)}</b> ${esc(x)}`)),
        esc(d.nota),
        `Na página da casa vês a planta, as imagens e as áreas, divisão a divisão.`,
      ], { texto: `Ver ${d.nome}`, link: `${SITE}${d.pagina}?utm_source=email&utm_campaign=planta_seq&utm_content=e2#porque` }, email),
    },
    {
      dia: 3,
      assunto: `O que vem no pacote técnico d${d.nome}`,
      html: corpo([
        ola,
        `A planta que recebeste serve para veres a casa. Para a construir, o teu arquiteto precisa dos desenhos em formato profissional. É isso que o pacote técnico d${esc(d.nome)} traz:`,
        lista(conteudoPacote(m).map(esc)),
        `O teu arquiteto abre os desenhos no AutoCAD, adapta a casa ao teu terreno e às regras da tua câmara, e submete o projeto. Não tem de desenhar tudo do zero.`,
        `O que o pacote não é: não é um projeto licenciado nem assinado, e não inclui as especialidades nem o licenciamento. É uma base de referência de arquitetura, que o teu arquiteto confirma e assina.`,
      ], { texto: "Ver o pacote técnico", link: pacote(m, "e3") }, email),
    },
    {
      dia: 5,
      assunto: `Último email sobre ${d.nome}`,
      html: corpo([
        ola,
        `Este é o último email desta série.`,
        `Se queres levar ${esc(d.nome)} ao teu arquiteto, o pacote técnico com os desenhos em DWG editável continua disponível.`,
        `Pagas e descarregas logo a seguir, e recebes também o link por email. O pagamento é feito pela Stripe.`,
        `Se tiveres uma dúvida antes de comprar, responde a este email ou manda mensagem no WhatsApp para o 930 423 456.`,
      ], { texto: "Ver o pacote técnico", link: pacote(m, "e4") }, email),
    },
  ];
}
