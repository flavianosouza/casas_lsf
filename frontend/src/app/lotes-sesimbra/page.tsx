import type { Metadata } from "next";
import Image from "next/image";
import s from "../guia-casa-lsf/guia.module.css";
import l from "./lotes.module.css";
import Comprar from "./Comprar";
import Promessa from "../pacote-tecnico/Promessa";

const URL = "https://casaslsf.com/lotes-sesimbra";
export const metadata: Metadata = {
  title: "Lotes de Sesimbra: o que tens de saber antes de dares sinal · guia 19,99 €",
  description:
    "Quinta do Conde, Ribeira do Marchante e Lagoa de Albufeira: o que a câmara deixa construir, os 473 lotes da Ribeira do Marchante com o sol de cada um, 8 armadilhas, 15 perguntas e 23 documentos oficiais.",
  alternates: { canonical: URL },
  openGraph: {
    title: "O lote mais barato pode ser o mais caro que vais comprar",
    description: "Lotes de Sesimbra, lote a lote. Guia da OBRASNET com o mapa dos 473 lotes da Ribeira do Marchante e 23 documentos oficiais.",
    url: URL,
    images: ["/lotes-sesimbra/og.jpg"],
    type: "website",
  },
};

const CUSTOS = [
  ["“Tem infraestruturas.”", "Tem a rede na rua, mas a ligação está feita? Está paga? Há quem tenha pago preço de lote por um terreno sem infraestruturas. E mesmo com a rede à porta, um comprador relatou 640 € por 4 metros de ramal de água; outro recebeu um orçamento de 3 300 € para 20 metros.", "No guia: as perguntas que separam “infraestruturas” de obras recebidas e pagas."],
  ["“É numa AUGI, por isso é mais barato.”", "Numa AUGI os proprietários pagam a sua parte das obras de urbanização. Houve uma administração conjunta que foi a tribunal cobrar mais de 45 mil euros de comparticipações a uma proprietária de três lotes.", "No guia: o que pedir por escrito à administração conjunta e o que procurar no registo predial (hipoteca legal, quota indivisa)."],
  ["“Dá para fazer a casa que quiseres.”", "Na Ribeira do Marchante o máximo são 169,20 m², 2 pisos, sem um metro de tolerância e sem anexos no quintal: nem garagem, nem escritório no fundo. Na Quinta do Conde há lotes onde és obrigado a construir pelo menos dois apartamentos.", "No guia: as regras de cada zona de Sesimbra, em português simples."],
  ["“Tem projeto aprovado.”", "Desenhos bonitos do vendedor não são o processo da câmara. Um projeto pode ter caducado ou ter condições por cumprir.", "No guia: o que pedir e onde, para saberes o que está mesmo aprovado."],
];

const RECEBES = [
  ["O mapa dos 473 lotes", "A Ribeira do Marchante redesenhada lote a lote sobre a fotografia aérea, com o sol de cada lote. Em alta resolução."],
  ["Porque este lote e não aquele", "O que ganhas e o que perdes em cada tipo de lote, com as horas de sol de inverno, primavera e verão."],
  ["As regras de cada zona", "Quinta do Conde, Ribeira do Marchante, Lagoa de Albufeira, Casal do Sapo e o resto do concelho: o que podes construir, quantos pisos, o que é proibido."],
  ["8 armadilhas", "O lote barato que sai caro: AUGI, quotas, infraestruturas, projetos aprovados, cedências, o lado frio da rua."],
  ["15 perguntas antes do sinal", "Ao vendedor, à administração conjunta e à câmara. Para fazeres por escrito."],
  ["23 documentos oficiais", "PDM, planos de urbanização e de pormenor, plantas, condicionantes, casas-tipo da câmara. Já descarregados e organizados."],
];

const FAQ = [
  ["Como recebo?", "Logo a seguir ao pagamento abre-se a página para descarregares o guia e o pacote com os documentos. Enviamos também o guia para o teu email."],
  ["Como posso pagar?", "Cartão ou MB WAY, num pagamento seguro da Stripe."],
  ["É só para Sesimbra?", "Sim. As regras mudam de concelho para concelho, por isso cada concelho tem o seu guia. Sesimbra é o primeiro porque é onde há mais terrenos pequenos à venda na Grande Lisboa e na Margem Sul."],
  ["Isto substitui a câmara?", "Não. Explica-te as regras e os documentos públicos e diz-te o que perguntar. A informação que vincula a câmara sobre um lote concreto é a que a câmara te dá por escrito, e o guia ensina-te a pedi-la."],
  ["Os documentos são oficiais?", "Sim: são os publicados pela Câmara de Sesimbra, pelo Diário da República e pela DGT. O redesenho do mapa e o estudo do sol são trabalho da OBRASNET e estão identificados como tal."],
  ["O mapa tem a numeração oficial dos lotes?", "Ainda não. A cópia publicada no Diário da República não deixa ler os números, por isso usamos um código nosso. Pedimos a planta original à câmara; quando chegar, enviamos-te a versão nova por email, sem custo."],
  ["E se o meu lote não estiver no mapa?", "O mapa lote a lote é da Ribeira do Marchante. As regras de todo o concelho estão no guia. Se tens um lote concreto e dúvidas, escreve-nos."],
];

export default function LotesSesimbra() {
  return (
    <main className={s.page}>
      {/* TOPO: primeiro o que o Reel prometeu (o mapa, grátis); o guia pago vem logo a seguir */}
      <Promessa
        kicker="Grátis · o mapa no teu email"
        titulo="O mapa dos lotes de Sesimbra, grátis"
        texto="Os 473 lotes da Ribeira do Marchante, quarteirão a quarteirão, com o lado da rua e o sol de cada lote. Recebe-o no teu email e vê onde fica o teu."
        img="/lotes-sesimbra/mapa.webp" w={2400} h={1214}
        alt="Mapa dos 473 lotes da Ribeira do Marchante, em Sesimbra, com a orientação solar de cada lote"
        ficheiro="/lotes-sesimbra/mapa-lotes-sesimbra-obrasnet.jpg" nomeFicheiro="mapa-lotes-sesimbra-obrasnet.jpg"
        botao="Receber o mapa grátis"
        captura="/mapa/sesimbra"
        nota="Mapa de estudo feito pela OBRASNET a partir de documentos públicos da câmara"
        largo
      />
      <section className={s.hero} style={{ paddingTop: "2rem" }}>
        <div className={s.heroTxt}>
          <span className={s.pill}>Sesimbra · guia + mapa + 23 documentos · 19,99 €</span>
          <h2 className={l.h2Hero}>O lote mais barato pode ser <em>o mais caro que vais comprar.</em></h2>
          <p className={s.lead}>Filtraste pelo preço, viste a escola e o supermercado. Falta o resto: o que a câmara te deixa construir, que contas vêm atrás do lote e em que casa vais viver. Em Sesimbra já vimos tudo por ti, lote a lote.</p>
          <div className={s.ctas}>
            <Comprar texto="Quero saber antes de comprar" />
            <a href="#lado" className={s.btnGhost}>Ver o lado da rua</a>
          </div>
          <p className={s.nota}>Descarregas no momento. Cartão ou MB WAY.</p>
        </div>
        <div className={s.capa}>
          <Image src="/lotes-sesimbra/p1.webp" alt="Capa do guia Lotes de Sesimbra" width={744} height={1053} priority sizes="(max-width: 900px) 70vw, 34vw" />
        </div>
      </section>

      <section className={s.numeros}>
        {[["473", "lotes mapeados"], ["23", "documentos oficiais"], ["8", "armadilhas"], ["15", "perguntas antes do sinal"]].map(([n, t]) => (
          <div key={t}><b>{n}</b><span>{t}</span></div>
        ))}
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Tu fazes o que toda a gente faz</span>
        <h2>Abres o idealista. Pões “até 50 mil”. Ordenas pelo mais barato.</h2>
        <div className={l.historia}>
          <p>Vês se há escola perto. Supermercado. Se o anúncio diz “infraestruturas”. E ligas para o primeiro.</p>
          <p>É normal. O lote é o primeiro grande gasto e ninguém quer pagar a mais.</p>
          <p>Só que <b>o preço do lote é o único número que o anúncio te mostra.</b> Todos os outros aparecem depois de assinares.</p>
        </div>
      </section>

      <section id="lado" className={s.bloco}>
        <span className={s.kicker}>O lado da rua</span>
        <h2>Dois lotes frente a frente. Mesmo tamanho, mesmas regras. Qual compravas?</h2>
        <p className={s.lead}>Na Ribeira do Marchante, na Quinta do Conde, há 473 lotes de 7,05 × 20 m com o mesmo regulamento. No anúncio parecem iguais. Olha para dois deles, um de cada lado da mesma rua:</p>
        <div className={l.ab}>
          <div className={`${l.lote} ${l.frio}`}><h3>Lote A · topo a norte</h3><div className={l.h}>0 h</div><p>de sol direto na parede lateral do rés-do-chão no dia mais curto do ano.</p><p>Quem vive assim fala de paredes que quase não secam no inverno, condensação e bolor.</p></div>
          <div className={`${l.lote} ${l.quente}`}><h3>Lote B · topo a sul</h3><div className={l.h}>≈ 7 h</div><p>de sol direto na mesma parede, no mesmo dia.</p><p>Uma parede inteira a aquecer a casa de graça, todos os invernos.</p></div>
        </div>
        <Image className={l.mapa} src="/lotes-sesimbra/quarteiroes.webp" alt="Pormenor dos quarteirões da Ribeira do Marchante com o sol de cada lote" width={1350} height={950} sizes="(max-width: 1180px) 100vw, 1180px" />
        <p className={l.frase}>O vendedor vende-te metros quadrados. <em>Nós mostramos-te a casa que esses metros te vão dar.</em></p>
        <p className={s.fonte} style={{ textAlign: "center" }}>Cálculo OBRASNET para 38,5° N, a 1,5 m do chão, com a sombra das casas em frente. Explicado no guia.</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Os 473 lotes</span>
        <h2>Pintámos a Ribeira do Marchante lote a lote</h2>
        <Image className={l.mapa} src="/lotes-sesimbra/mapa.webp" alt="Mapa dos 473 lotes da Ribeira do Marchante com a orientação solar de cada lote" width={2400} height={1214} sizes="(max-width: 1180px) 100vw, 1180px" />
        <div className={l.legenda}>
          <span><i style={{ background: "#FFC400" }} />Topo a sul: o melhor sol de inverno</span>
          <span><i style={{ background: "#34C759" }} />Jardim com sol da tarde</span>
          <span><i style={{ background: "#3BA7FF" }} />Jardim com sol da manhã</span>
          <span><i style={{ background: "#9AA6B8" }} />Topo a norte: o lado frio</span>
        </div>
        <p className={s.fonte}>Redesenho OBRASNET sobre a planta publicada no Diário da República (RCM 10/2005) e a ortofoto de 2018 da DGT (CC BY 4.0). Não substitui a planta oficial.</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O que o anúncio não mostra</span>
        <h2>As frases que custam dinheiro</h2>
        <div className={l.custos}>
          {CUSTOS.map(([t, d, g]) => (<div key={t} className={l.custo}><h3>{t}</h3><p>{d}</p><p className={l.g}>{g}</p></div>))}
        </div>
        <p className={l.frase}>Nada disto está no anúncio. <em>Tudo isto aparece depois de assinares.</em></p>
        <p className={s.fonte} style={{ textAlign: "center" }}>Relatos de compradores no Fórum da Casa; acórdão do Tribunal da Relação de Lisboa de 25/01/2022; RCM 10/2005; regras HC2 da Quinta do Conde (2025).</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>A ordem certa</span>
        <h2>Como se escolhe um lote (e quase ninguém faz)</h2>
        <ol className={l.passos}>
          <li><b>1</b>O que a câmara deixa construir ali</li>
          <li><b>2</b>Se o lote está limpo: registo, ónus, dívidas à AUGI</li>
          <li><b>3</b>Se as infraestruturas estão feitas, recebidas e pagas</li>
          <li><b>4</b>Para onde fica virado: sol, frio, ruído</li>
          <li><b>5</b>Que custos vêm com ele</li>
          <li><b>6</b>Só agora: o preço <s>(que é por onde toda a gente começa)</s></li>
        </ol>
      </section>

      <section id="dentro" className={s.bloco}>
        <span className={s.kicker}>O que recebes</span>
        <h2>Tudo o que precisas de saber sobre os lotes de Sesimbra</h2>
        <ol className={s.caps}>
          {RECEBES.map(([t, d], i) => (<li key={t}><b>{String(i + 1).padStart(2, "0")}</b><div><h3>{t}</h3><p>{d}</p></div></li>))}
        </ol>
        <div className={s.paginas} style={{ marginTop: "1.4rem" }}>
          {[["p7", "O mapa dos 473 lotes"], ["p8", "O sol de cada lote"], ["p9", "Porque este lote e não aquele"], ["p11", "O lote barato que sai caro"], ["p13", "As 15 perguntas"], ["p14", "Como tratar das coisas na câmara"]].map(([f, a]) => (
            <figure key={f}><Image src={`/lotes-sesimbra/${f}.webp`} alt={a} width={744} height={1053} sizes="(max-width: 700px) 50vw, 30vw" /><figcaption>{a}</figcaption></figure>
          ))}
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O trabalho que te poupamos</span>
        <h2>Fizemos o que levaria dias</h2>
        <div className={l.historia}>
          <p>Descobrir que plano se aplica ao lote. Ir à câmara, tirar senha, esperar, marcar atendimento. Pagar cópias. Ler regulamentos escritos para técnicos. E no fim ainda não saber o que perguntar.</p>
          <p><b>Está tudo feito e explicado.</b> Na câmara só vais precisar de confirmar o teu lote, e já sabes o que pedir.</p>
        </div>
        <table className={l.conta}>
          <tbody>
            <tr><td>Uma ligação de água que afinal não estava paga (relatos de compradores)</td><td>640 a 3 300 €</td></tr>
            <tr><td>Comparticipações de uma AUGI por pagar (caso em tribunal)</td><td>+ de 45 000 €</td></tr>
            <tr><td>Uma casa no lado frio da rua</td><td>todos os invernos</td></tr>
            <tr><td>Saber tudo isto antes de dares sinal</td><td>19,99 €</td></tr>
          </tbody>
        </table>
      </section>

      <section className={s.bloco}>
        <div className={s.dois}>
          <div className={s.sim}><h3>É para ti se…</h3><ul>
            <li>Estás a ver lotes em Sesimbra (Quinta do Conde, Ribeira do Marchante, Lagoa de Albufeira).</li>
            <li>Tens um lote em vista ou vais dar sinal em breve.</li>
            <li>Queres saber o que podes construir antes de pagar projeto.</li>
          </ul></div>
          <div className={s.nao}><h3>Não é para ti se…</h3><ul>
            <li>Já compraste e já tens projeto aprovado.</li>
            <li>Procuras lote noutro concelho (os próximos guias vêm a caminho).</li>
          </ul></div>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.autor}>
          <span className={s.kicker}>Quem fez</span>
          <h2>Flaviano Souza, OBRASNET</h2>
          <p>Constrói casas em aço leve na Grande Lisboa e na Margem Sul desde 2016 e anda em obra há mais de 20 anos. Vê sempre o mesmo erro: clientes que chegam com o lote já comprado e o problema já pago. Este guia é o que gostava que cada um soubesse antes. No Instagram, <a href="https://www.instagram.com/obras_net/" target="_blank" rel="noopener">@obras_net</a>.</p>
        </div>
      </section>

      <section id="comprar" className={s.bloco}>
        <div className={s.oferta}>
          <span className={s.kicker}>Lotes de Sesimbra</span>
          <h2>O guia antes de dares sinal</h2>
          <div className={s.preco}>19,99 €<small>pagamento único, IVA incluído</small></div>
          <ul>
            <li>Guia em PDF (16 páginas, 11 capítulos)</li>
            <li>Mapa dos 473 lotes da Ribeira do Marchante com o sol de cada um</li>
            <li>As regras de cada zona de Sesimbra, em português simples</li>
            <li>8 armadilhas e as 15 perguntas antes do sinal</li>
            <li>23 documentos oficiais num só ficheiro</li>
            <li>Atualização grátis quando a câmara enviar a planta original</li>
          </ul>
          <Comprar texto="Quero o guia por 19,99 €" cls={s.btnGrande} />
          <p className={s.nota}>Pagamento seguro pela Stripe: cartão ou MB WAY. Descarregas logo a seguir.</p>
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Perguntas</span>
        <h2>Antes de comprares</h2>
        <div className={s.faq}>{FAQ.map(([q, r]) => (<details key={q}><summary>{q}</summary><p>{r}</p></details>))}</div>
        <p className={s.fonte} style={{ marginTop: "1rem" }}>Guia informativo baseado em documentos públicos, lidos a 10/12/2026. Não é aconselhamento jurídico.</p>
      </section>

      <footer className={s.rodape}>OBRASNET UNIP LDA · construção em aço leve desde 2016 · <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a></footer>
      <div className={s.barra}><span>Lotes de Sesimbra · <b>19,99 €</b></span><Comprar texto="Comprar" cls={s.btnBarra} /></div>
    </main>
  );
}
