import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import { moedaDoPais } from "../pacote-tecnico/modelos";
import { NOVIDADES_LIGADAS, PAGINA_CASA_EM_O } from "@/lib/plantaCasaEmO";
import Ampliar from "./Ampliar";
import { Etiquetas, Lote, Sinal, Zonas } from "./desenhos";
import Pedir from "./Pedir";
import Volta from "./Volta";
import c from "./casao.module.css";

// Casa em O, estado A: só a planta grátis, sem venda. NÃO PUBLICAR sem o ok do dono.
// O estado B (com o pacote) entra neste mesmo endereço quando o pacote existir e for conferido.
export const dynamic = "force-dynamic"; // o país decide-se no servidor

const DESCRICAO = "Recebe grátis, por email, as plantas de Portugal e do Brasil, com as áreas e as distâncias ao limite do lote. São imagens, não ficheiros editáveis.";

// A mesma função das outras páginas: Brasil por um lado, todos os outros países (e sem país) por outro.
const noBrasil = async () => moedaDoPais((await headers()).get("cf-ipcountry")) === "brl";

export async function generateMetadata(): Promise<Metadata> {
  const titulo = `Casa em O térrea, ${(await noBrasil()) ? "3 quartos" : "T3"} com suíte: plantas grátis`;
  return {
    title: { absolute: titulo },
    description: DESCRICAO,
    alternates: { canonical: PAGINA_CASA_EM_O },
    robots: { index: false, follow: false }, // fora da pesquisa e do sitemap.ts até ao ok
    openGraph: {
      title: titulo,
      description: DESCRICAO,
      url: PAGINA_CASA_EM_O,
      siteName: "Casas LSF",
      locale: "pt_PT",
      images: [{ url: "/casa-em-o/og.jpg", width: 1200, height: 630 }],
      type: "website",
    },
  };
}

export default async function Page() {
  const br = await noBrasil();

  const vidro = br ? `${c.casa3d} ${c.espelho}` : c.casa3d; // no Brasil, as imagens 3D aparecem espelhadas, como a planta
  const legenda = <figcaption>Visualização 3D, com a casa sem telhado</figcaption>;
  const noite = { src: "/casa-em-o/casa-noite.webp", width: 679, height: 770, unoptimized: true }; // já vem no tamanho e no peso certos

  return (
    <main className={c.page}>
      {/* 1 · TOPO E PEDIDO */}
      <section className={`${c.w} ${c.topo}`}>
        <div className={c.titulo}>
          <div className={c.linhaTopo}>
            <p className={c.kicker}>{br ? "Casa em O térrea · 3 quartos com suíte" : "Casa em O térrea · T3 com suíte"}</p>
            <Image src="/images/logo-obrasnet.png" alt="OBRASNET" width={92} height={24} />
          </div>
          <h1>Uma casa à volta do pátio, já desenhada para levares ao teu arquiteto.</h1>
        </div>
        <figure className={c.heroi}>
          <div className={vidro}><Image {...noite} alt="A casa inteira vista de cima, de noite, com as divisões à volta do pátio com piscina" priority fetchPriority="high" /></div>
          {legenda}
        </figure>
        <div id="pedir" className={c.pedir}>
          <p className={c.linhaLote}><b>{br ? "No Brasil, desenhada para um lote de 15\u00a0×\u00a025\u00a0m." : "Desenhada para um lote de 18\u00a0×\u00a025\u00a0m."}</b></p>
          <p className={c.oQueRecebes}>Recebes duas plantas em imagem, não editáveis.</p>
          <Pedir comNovidades={NOVIDADES_LIGADAS} />
          <p className={c.nota}>Plantas de estudo, sem revisão de arquiteto. Não estão aprovadas nem licenciadas.</p>
          <p className={c.recebe}>Recebe grátis, por email, as plantas de Portugal e do Brasil, com as áreas e as distâncias ao limite do lote. São imagens, não ficheiros editáveis.</p>
        </div>
      </section>

      {/* 2 · A VOLTA: a casa fica presa no ecrã, amanhece, e as zonas acendem uma a uma */}
      <Volta rotulo="A casa por dentro">
        <div className={c.preso}>
          <div className={`${c.w} ${c.voltaGrade}`}>
            <h2><span>O pátio fica no meio.</span> <span>A casa dá a volta.</span></h2>
            <figure className={c.palco} data-palco="">
              <div className={c.medida}>
                <div className={vidro}>
                  <Image {...noite} alt="" loading="lazy" />
                  <Image {...noite} src="/casa-em-o/casa-dia.webp" data-dia="" alt="A mesma casa de dia, vista de cima" loading="lazy" className={c.deDia} />
                  <Zonas />
                </div>
                {legenda}
              </div>
            </figure>
            <div className={c.voltaTxt}>
              <div className={c.barras} aria-hidden="true">{[0, 1, 2, 3].map((n) => <span key={n}><i data-barra="" /></span>)}</div>
              <ul className={c.pontos}>
                <li><b>O pátio.</b> Tem 8&nbsp;×&nbsp;4,3&nbsp;m e casa dos quatro lados.</li>
                <li><b>A sala e o jantar.</b> {br ? "Abrem para o pátio, com vidro virado a norte, de onde vem o sol do meio-dia na maior parte do ano." : "Abrem para o pátio, com vidro virado a sul."}</li>
                <li><b>Os três quartos.</b> Têm janela para o jardim de trás, a 6&nbsp;m do limite do lote.</li>
                <li><b>Os lados.</b> Nenhuma janela nas fachadas laterais. De um lado há só a porta da {br ? "lavanderia" : "lavandaria"}.</li>
              </ul>
            </div>
          </div>
        </div>
      </Volta>

      {/* 3 · O LOTE E A PLANTA */}
      <section className={`${c.papel} ${c.faixa}`}>
        <div className={`${c.w} ${c.loteGrade}`}>
          <div className={c.loteCol}>
            <Lote br={br} />
            <p className={c.oLote}><b>O lote.</b> {br ? "A rua fica a sul. Ficam 1,5\u00a0m livres de cada lado, 5\u00a0m à frente e 6\u00a0m atrás." : "A rua fica a norte. Ficam 3\u00a0m livres de cada lado, 5\u00a0m à frente e 6\u00a0m atrás."}</p>
          </div>
          <div className={c.plantaCol}>
            <p className={c.area}>São <b>133,4&nbsp;m²</b> de {br ? "área construída" : "área bruta"}, num só piso.</p>
            <Ampliar {...(br
              ? { src: "/casa-em-o/planta-br.webp", alt: "Planta da Casa em O para o Brasil, no lote de 15 por 25 metros, com o pátio e a piscina ao centro", w: 1037, h: 1591 }
              : { src: "/casa-em-o/planta-pt.webp", alt: "Planta da Casa em O para Portugal, no lote de 18 por 25 metros, com o pátio e a piscina ao centro", w: 1100, h: 1487 })}>
              <span className={c.planta}>
                <Image src={br ? "/casa-em-o/planta-casa-br.webp" : "/casa-em-o/planta-casa-pt.webp"} alt="" width={br ? 812 : 813} height={br ? 949 : 950} loading="lazy" sizes="(max-width: 860px) 92vw, 560px" />
                <Etiquetas br={br} />
              </span>
              <span className={c.toca}>Toca para ampliar</span>
            </Ampliar>
          </div>
        </div>
      </section>

      {/* 4 · OS CONTRAS (sempre abertos: as imagens mostram sol na piscina) */}
      <section className={`${c.papel} ${c.faixa} ${c.junta}`}>
        <div className={c.w}>
          <h2>O que esta casa tem de menos bom</h2>
          <ul className={c.contras}>
            <li><Sinal tipo="sombra" br={br} />
              {br
                ? <p><b>No inverno pode haver sombra.</b> Só a estimámos para Portugal. Pede ao teu arquiteto que a calcule para a tua cidade.</p>
                : <p><b>No inverno há sombra.</b> Ao meio-dia de 21 de dezembro, ela cobre o pátio e sobe cerca de 1,2&nbsp;m no vidro da sala. É uma estimativa nossa, por confirmar com o telhado final.</p>}</li>
            <li><Sinal tipo="corredor" br={br} /><p><b>Tem mais corredor.</b> Dar a volta ao pátio gasta 22% da área útil em hall e galerias.</p></li>
            <li><Sinal tipo="piscina" br={br} /><p><b>Não há orçamento.</b> A planta não traz preços, nem da casa nem da piscina. A piscina é só desenho.</p></li>
            <li><Sinal tipo="vizinho" br={br} /><p><b>De cima vê-se.</b> Um vizinho num piso mais alto pode ver o pátio.</p></li>
          </ul>
        </div>
      </section>

      {/* 5 · PERGUNTAS */}
      <section className={`${c.papel} ${c.faixa} ${c.junta}`}>
        <div className={`${c.w} ${c.faq}`}>
          <h2>Perguntas rápidas</h2>
          <details>
            <summary>É uma casa feita à medida do meu lote?</summary>
            <p>{`Não. Já está desenhada, para um lote de ${br ? "15 × 25 m com a rua a sul" : "18 × 25 m com a rua a norte"}. Se a tua rua ficar noutro lado, o teu arquiteto tem de rodar ou espelhar a casa. Compara com o teu lote e fala com ele.`}</p>
          </details>
          <details>
            <summary>{br ? "Serve para aprovar na prefeitura?" : "Serve para entregar na câmara?"}</summary>
            <p>Não chega. É uma planta de estudo: um técnico habilitado adapta, completa e assina.</p>
          </details>
          <details>
            <summary>A planta foi verificada?</summary>
            <p>{br
              ? "Verificação automática feita por nós, só com regras portuguesas: 55 regras certas, 0 falhas e 3 avisos. Não diz nada sobre as regras da tua cidade. A planta não teve revisão de arquiteto."
              : "Verificação automática feita por nós: 55 regras certas, 0 falhas e 5 avisos. O PDM do teu concelho, o plano que diz o que se pode construir em cada zona, não foi lido. A planta não teve revisão de arquiteto."}</p>
          </details>
        </div>
      </section>

      {/* 6 · FECHO: o botão leva ao pedido do topo. Só a âncora, para não apagar o ?utm_... do endereço. */}
      <section className={`${c.w} ${c.fecho}`}>
        <h2>Vê a Casa em O com medidas.</h2>
        <figure className={c.fechoCasa}>
          <div className={vidro}><Image {...noite} alt="A casa inteira vista de cima, de noite" loading="lazy" /></div>
          {legenda}
        </figure>
        <div className={c.fechoAcao}>
          <a className={c.btn} href="#pedir">Receber as plantas grátis</a>
          <p>Dúvidas? Escreve para <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a>.</p>
        </div>
      </section>
    </main>
  );
}
