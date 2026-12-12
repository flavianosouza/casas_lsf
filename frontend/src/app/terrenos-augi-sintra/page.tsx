import type { Metadata } from "next";
import Image from "next/image";
import s from "../guia-casa-lsf/guia.module.css";
import l from "../lotes-sintra/lotes.module.css";
import Comprar from "./Comprar";
import Promessa from "../pacote-tecnico/Promessa";
import { PRECO } from "../api/terrenos-augi-sintra/sessao";

const URL = "https://casaslsf.com/terrenos-augi-sintra";
export const metadata: Metadata = {
  title: `Terrenos nas AUGI de Sintra, lote a lote, antes de dares sinal · guia ${PRECO}`,
  description:
    "77 terrenos à venda dentro de 23 AUGI de Sintra, três loteamentos redesenhados lote a lote sobre o satélite, o que se pode construir em cada lote, as taxas da legalização e as perguntas antes do sinal.",
  alternates: { canonical: URL },
  openGraph: {
    title: "O terreno barato de Sintra quase sempre está numa AUGI",
    description: "Guia da OBRASNET com os terrenos à venda dentro das AUGI de Sintra e três loteamentos lote a lote.",
    url: URL,
    images: ["/terrenos-augi-sintra/og.jpg"],
    type: "website",
  },
};

const CUSTOS = [
  ["“Vende-se terreno.”", "Até haver alvará de loteamento, muitas vezes compras uma parte (avos) de um prédio maior, e não um lote. Numa AUGI, a venda de avos de um prédio rústico precisa de parecer favorável da câmara (Lei n.º 91/95, artigo 54.º).", "No guia: lote, quota ou avos, e que papel pedir em cada caso."],
  ["“Tudo pago.”", "Os encargos da legalização (ruas, redes, projetos, taxas) são dos donos e têm privilégio sobre o próprio prédio (Lei n.º 91/95, artigo 3.º). Se o vendedor não pagou a parte dele, a conta pode passar para ti.", "No guia: a declaração que deves pedir antes do sinal."],
  ["“Só faltam as taxas.”", "Em Varge Mondar, a câmara calculou 73.711,70 € de taxas para um loteamento de 9 lotes: cerca de 8.190 € por lote.", "No guia: o que entra na conta de uma AUGI."],
  ["“A legalização está quase.”", "O PDM de Sintra fixou 5 anos para a reconversão das AUGI. Se o prazo falhar, as áreas ainda sem construção podem voltar a ser solo rústico.", "No guia: como saber em que fase está a AUGI do terreno."],
];

const RECEBES = [
  ["O mapa das AUGI com os terrenos à venda", "Os 77 terrenos anunciados dentro de 23 AUGI de Sintra, com a área, a classe do anúncio, o preço e a fase em que está a legalização."],
  ["Três loteamentos redesenhados lote a lote", "Rua de Olhão (Casal de Cambra), Mato Corte (Albarraque) e Varge Mondar, sobre a imagem de satélite: lotes vazios, onde a casa pode ficar e para onde fica o jardim."],
  ["O que se constrói em cada lote", "Área, tipo de moradia, pisos, fogos, implantação e cave, tirados dos quadros oficiais dos loteamentos."],
  ["Lote, quota ou avos", "O que estás mesmo a comprar em cada fase da legalização e o que pedir antes de pagar."],
  ["Quanto custa legalizar", "Um caso real com as taxas calculadas pela câmara e tudo o que entra na conta de uma AUGI."],
  ["Mudar as regras de um lote", "Três pedidos reais de 2026 e porque é arriscado comprar a contar com uma alteração ao alvará."],
  ["12 perguntas antes do sinal", "O que perguntar ao vendedor, à administração conjunta e à câmara, e que papel prova cada resposta."],
  ["Os ficheiros", "Mapas em alta resolução, tabelas CSV e os lotes em GeoJSON para abrir no Google Earth."],
];

const FAQ = [
  ["Como recebo?", "Logo a seguir ao pagamento abre-se a página para descarregares o guia e o pacote com os mapas e as tabelas. Enviamos também o guia para o teu email."],
  ["Como posso pagar?", "Cartão ou MB WAY, num pagamento seguro da Stripe."],
  ["Os mapas são oficiais?", "Os lotes vêm das plantas oficiais dos processos que a Câmara de Sintra pôs em consulta pública em 2026. O redesenho sobre o satélite (DGT, OrtoSat 2023) é trabalho da OBRASNET e está identificado como tal."],
  ["Os terrenos ainda estão à venda?", "A lista é de 11 de dezembro de 2026 e os anúncios mudam todos os dias. Serve para veres onde estão e o que custam; confirma sempre com o anunciante."],
  ["Isto substitui a câmara?", "Não. Explica-te os documentos públicos e diz-te o que perguntar. A informação que vincula a câmara sobre um terreno é a que ela te dá por escrito."],
  ["E se o loteamento mudar?", "Os três loteamentos ainda não têm alvará emitido, por isso as regras podem mudar até lá. O guia diz-te como confirmar a fase de cada processo."],
  ["Já comprei o guia dos lotes de Sintra. É o mesmo?", "Não. O guia dos lotes de Sintra explica as zonas do PDM de todo o concelho. Este vai às AUGI: os terrenos à venda dentro delas e três loteamentos lote a lote."],
];

export default function TerrenosAugiSintra() {
  return (
    <main className={s.page}>
      {/* TOPO: primeiro o que o Reel prometeu (o mapa, grátis); o guia pago vem logo a seguir */}
      <Promessa
        kicker="Comentaste AUGI? Aqui está o mapa"
        titulo="O mapa das AUGI de Sintra com os terrenos à venda, grátis"
        texto="As AUGI do concelho e os 77 terrenos anunciados dentro delas a 11 de dezembro de 2026. Descarrega e vê se o terreno que andas a ver está numa."
        img="/terrenos-augi-sintra/mapa.webp" w={1600} h={1203}
        alt="Mapa das AUGI de Sintra com os terrenos à venda"
        ficheiro="/terrenos-augi-sintra/mapa-augi-sintra-obrasnet.jpg" nomeFicheiro="mapa-augi-sintra-obrasnet.jpg"
        botao="Descarregar o mapa grátis"
        nota="Delimitação das AUGI e anúncios do idealista (11/12/2026), cruzados pela OBRASNET"
      />
      <section className={s.hero} style={{ paddingTop: "2rem" }}>
        <div className={s.heroTxt}>
          <span className={s.pill}>Sintra · AUGI · guia + mapas lote a lote · {PRECO}</span>
          <h2 className={l.h2Hero}>Um terreno numa AUGI vem com contas <em>que o anúncio não mostra.</em></h2>
          <p className={s.lead}>Ruas por fazer, taxas por pagar, terreno a ceder à câmara e, muitas vezes, ainda nem há lote. Lemos os processos da câmara e mostramos-te, lote a lote, o que podes construir e o que falta resolver.</p>
          <div className={s.ctas}>
            <Comprar texto="Quero ver os lotes antes de comprar" />
            <a href="#lotes" className={s.btnGhost}>Ver um loteamento</a>
          </div>
          <p className={s.nota}>Descarregas no momento. Cartão ou MB WAY.</p>
        </div>
        <div className={s.capa}>
          <Image src="/terrenos-augi-sintra/p1.webp" alt="Capa do guia Terrenos nas AUGI de Sintra" width={744} height={1053} priority sizes="(max-width: 900px) 70vw, 34vw" />
        </div>
      </section>

      <section className={s.numeros}>
        {[["77", "terrenos à venda dentro de AUGI"], ["23", "AUGI com anúncios"], ["3", "loteamentos lote a lote"], ["8.190 €", "de taxas por lote num caso real"]].map(([n, t]) => (
          <div key={t}><b>{n}</b><span>{t}</span></div>
        ))}
      </section>

      {/* VSL: o vídeo do loteamento */}
      <section className={s.bloco} id="video">
        <div style={{ display: "grid", gridTemplateColumns: "minmax(240px, 360px) 1fr", gap: "2rem", alignItems: "center" }} className={l.vslGrid}>
          <div style={{ borderRadius: 22, overflow: "hidden", aspectRatio: "9 / 16", background: "#000", boxShadow: "0 24px 70px rgba(0,0,0,.45)" }}>
            <video src="/terrenos-augi-sintra/vsl.mp4" poster="/terrenos-augi-sintra/vsl-capa.jpg" controls playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          <div>
            <span className={s.kicker}>Em 1 minuto e meio</span>
            <h2>Porque é que estes terrenos são tão baratos</h2>
            <p className={s.lead}>O que vem escrito nos processos da câmara e nunca aparece no anúncio: ruas por fazer, taxas por lote e terreno a ceder. E como ver, lote a lote, o que podes construir.</p>
            <div className={s.ctas}><Comprar texto={`Quero o guia por ${PRECO}`} /></div>
          </div>
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Tu fazes o que toda a gente faz</span>
        <h2>Vês um terreno de 500 m² em Casal de Cambra por 58.000 €. E ligas logo.</h2>
        <div className={l.historia}>
          <p>É o mais barato de todos os terrenos anunciados dentro de uma AUGI de Sintra. Parece a oportunidade que andavas à procura.</p>
          <p>Só que o próprio anúncio diz <b>não urbanizável</b>. E dos 77 terrenos à venda dentro de AUGI, 11 dizem o mesmo.</p>
          <p>Nos outros, a pergunta é outra: <b>já há lote, ou compras uma parte de um prédio? E quanto falta pagar para legalizar?</b></p>
        </div>
        <p className={s.fonte}>idealista.pt, 11/12/2026: terrenos anunciados dentro da delimitação das AUGI de Sintra. Preços de anúncio, não de venda.</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O que o anúncio não mostra</span>
        <h2>As frases que custam dinheiro numa AUGI</h2>
        <div className={l.custos}>
          {CUSTOS.map(([t, d, g]) => (<div key={t} className={l.custo}><h3>{t}</h3><p>{d}</p><p className={l.g}>{g}</p></div>))}
        </div>
        <p className={l.frase}>Nada disto está no anúncio. <em>Tudo isto aparece depois do sinal.</em></p>
        <p className={s.fonte} style={{ textAlign: "center" }}>Lei n.º 91/95, artigos 3.º e 54.º; PDM de Sintra (RCM n.º 7-B/2020); apreciação técnica do processo P-2301/2020 da Câmara de Sintra.</p>
      </section>

      <section id="lotes" className={s.bloco}>
        <span className={s.kicker}>Lote a lote</span>
        <h2>Na Rua de Olhão há 8 lotes vazios. Em 6 cabem duas casas.</h2>
        <Image className={l.mapa} src="/terrenos-augi-sintra/lote.webp" alt="Loteamento da Rua de Olhão, em Casal de Cambra, redesenhado sobre o satélite" width={1600} height={1278} sizes="(max-width: 1180px) 100vw, 1180px" />
        <div className={l.historia}>
          <p>Redesenhámos sobre o satélite três loteamentos que a Câmara de Sintra pôs em consulta pública em 2026: <b>Rua de Olhão</b> (Casal de Cambra), <b>Mato Corte</b> (Albarraque) e <b>Varge Mondar</b>. Para cada lote vazio tens a área, o tipo de moradia, os pisos, os fogos, onde a casa pode ser implantada e para onde fica o jardim.</p>
          <p>Na Rua de Olhão, os lotes 12 a 17 admitem <b>2 fogos</b> numa moradia isolada com cave: uma casa para viver e outra para arrendar, no mesmo lote.</p>
        </div>
        <p className={s.fonte}>Processos P-3160/2021, P-554/2021 e P-2301/2020 da Câmara de Sintra; imagem DGT, OrtoSat 2023; redesenho OBRASNET.</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>A ordem certa</span>
        <h2>Como se escolhe um terreno numa AUGI</h2>
        <ol className={l.passos}>
          <li><b>1</b>Em que AUGI fica e em que fase está a legalização</li>
          <li><b>2</b>Se já há lote com alvará, ou se compras uma parte de um prédio</li>
          <li><b>3</b>O que o quadro do loteamento deixa construir naquele lote</li>
          <li><b>4</b>Quanto falta pagar à administração conjunta e à câmara</li>
          <li><b>5</b>Para onde fica o jardim e o que há à volta</li>
          <li><b>6</b>Só agora: o preço <s>(que é por onde toda a gente começa)</s></li>
        </ol>
      </section>

      <section id="dentro" className={s.bloco}>
        <span className={s.kicker}>O que recebes</span>
        <h2>Os terrenos das AUGI de Sintra, vistos por dentro</h2>
        <ol className={s.caps}>
          {RECEBES.map(([t, d], i) => (<li key={t}><b>{String(i + 1).padStart(2, "0")}</b><div><h3>{t}</h3><p>{d}</p></div></li>))}
        </ol>
        <div className={s.paginas} style={{ marginTop: "1.4rem" }}>
          {[["p6", "Rua de Olhão, lote a lote"], ["p7", "O que podes construir em cada lote"], ["p8", "Mato Corte: 36 lotes vazios"], ["p9", "Varge Mondar: 9 lotes novos"], ["p10", "Quanto custa legalizar"], ["p12", "As perguntas antes do sinal"]].map(([f, a]) => (
            <figure key={f}><Image src={`/terrenos-augi-sintra/${f}.webp`} alt={a} width={744} height={1053} sizes="(max-width: 700px) 50vw, 30vw" /><figcaption>{a}</figcaption></figure>
          ))}
        </div>
      </section>

      {/* QUE CASA CABE: a Casa do Arco foi desenhada para o lote 15 da Rua de Olhão */}
      <section className={s.bloco}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.6rem", alignItems: "center" }} className={l.vslGrid}>
          <Image src="/casa-do-arco/frente-tarde.webp" alt="Casa do Arco, desenhada para o lote 15 da Rua de Olhão, em Casal de Cambra" width={1072} height={670} sizes="(max-width: 800px) 100vw, 50vw" style={{ width: "100%", height: "auto", borderRadius: 18 }} />
          <div>
            <span className={s.kicker}>Que casa cabe num lote destes?</span>
            <h2>A Casa do Arco: duas casas num lote da Rua de Olhão</h2>
            <p className={s.lead}>Desenhámo-la para o lote 15 da Rua de Olhão, em Casal de Cambra, com as regras do alvará do loteamento: um T2 com jardim no rés-do-chão e um T3 com entrada própria no 1.º andar. Planta grátis, projeto em DWG e orçamento na página.</p>
            <div className={s.ctas}><a href="/casa-do-arco" className={s.btnGhost}>Ver a Casa do Arco</a></div>
          </div>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.dois}>
          <div className={s.sim}><h3>É para ti se…</h3><ul>
            <li>Estás a ver terrenos em Casal de Cambra, Belas, Rio de Mouro, Albarraque ou noutra zona de AUGI de Sintra.</li>
            <li>O preço baixo chamou-te a atenção e queres saber porquê.</li>
            <li>Queres comprar um lote para construir a tua casa, ou duas.</li>
          </ul></div>
          <div className={s.nao}><h3>Não é para ti se…</h3><ul>
            <li>Já tens o lote com alvará e o projeto aprovado.</li>
            <li>Procuras terreno fora de Sintra.</li>
          </ul></div>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.autor}>
          <span className={s.kicker}>Quem fez</span>
          <h2>Flaviano Souza, OBRASNET</h2>
          <p>Constrói casas em aço leve na Grande Lisboa e na Margem Sul desde 2016 e anda em obra há mais de 20 anos. Vê sempre o mesmo erro: clientes que chegam com o terreno já comprado e o problema já pago. Este guia é o que gostava que cada um soubesse antes. No Instagram, <a href="https://www.instagram.com/obras_net/" target="_blank" rel="noopener">@obras_net</a>.</p>
        </div>
      </section>

      <section id="comprar" className={s.bloco}>
        <div className={s.oferta}>
          <span className={s.kicker}>Terrenos nas AUGI de Sintra</span>
          <h2>Lote a lote, antes de dares sinal</h2>
          <div className={s.preco}>{PRECO}<small>pagamento único, IVA incluído</small></div>
          <ul>
            <li>Guia em PDF (16 páginas, 10 capítulos)</li>
            <li>Os 77 terrenos à venda dentro de 23 AUGI, em mapa e tabela</li>
            <li>Rua de Olhão, Mato Corte e Varge Mondar lote a lote</li>
            <li>O que se constrói em cada lote e para onde fica o jardim</li>
            <li>As taxas de um caso real e o que entra na conta</li>
            <li>12 perguntas antes do sinal</li>
            <li>Mapas em alta resolução, tabelas CSV e ficheiros GeoJSON</li>
          </ul>
          <Comprar texto={`Quero o guia por ${PRECO}`} cls={s.btnGrande} />
          <p className={s.nota}>Pagamento seguro pela Stripe: cartão ou MB WAY. Descarregas logo a seguir.</p>
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Perguntas</span>
        <h2>Antes de comprares</h2>
        <div className={s.faq}>{FAQ.map(([q, r]) => (<details key={q}><summary>{q}</summary><p>{r}</p></details>))}</div>
        <p className={s.fonte} style={{ marginTop: "1rem" }}>Guia informativo baseado em documentos públicos, lidos entre 7 e 12/12/2026. Não é aconselhamento jurídico.</p>
      </section>

      <footer className={s.rodape}>OBRASNET UNIP LDA · construção em aço leve desde 2016 · <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a></footer>
      <div className={s.barra}><span>Terrenos nas AUGI · <b>{PRECO}</b></span><Comprar texto="Comprar" cls={s.btnBarra} /></div>
    </main>
  );
}
