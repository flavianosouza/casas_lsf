import type { Metadata } from "next";
import Image from "next/image";
import s from "./cia.module.css";
import Comprar, { BarraFixa } from "./Comprar";
import { MODULOS, TOTAL_AULAS } from "./_conteudo/aulas";

const URL = "https://casaslsf.com/construtora-com-ia";
export const metadata: Metadata = {
  title: "Construtora com IA: marketing, atendimento e orçamentos da tua construtora com inteligência artificial",
  description:
    "Curso + kit de ferramentas para construtoras, empreiteiros, arquitetos e corretores: Reels de casas que as pessoas partilham, imagens a partir da planta, atendimento automático e orçamentos sem números inventados.",
  alternates: { canonical: URL },
  openGraph: { title: "Construtora com IA", description: "O sistema que usamos numa construtora real, passo a passo.", url: URL, images: ["/construtora-com-ia/casa-3d.webp"], type: "website" },
};

const PROVAS = [
  ["casa-3d", "Da planta à casa", "Uma casa nossa que ainda é só planta, em imagem realista. No módulo 2 aprendes a gerar imagens da tua casa a partir da planta."],
  ["visita-loja", "A casa que vende os próprios móveis", "Visita 360° no telemóvel: tocas no sofá e vês o preço. Está no ar em casaslsf.com/visita-serra."],
  ["pagina-venda", "Páginas que vendem sozinhas", "Páginas de venda com pagamento e entrega automática, feitas com IA. Esta foi feita assim."],
];

const BENEFICIOS = [
  ["Módulo 1", "Conteúdo que vende", "Reels de casas no formato que teve mais partilhas na nossa conta."],
  ["Módulo 2", "Da planta à imagem", "Ler a planta com IA e mostrar a casa antes de existir."],
  ["Módulo 3", "Atendimento automático", "Comentário com palavra-chave, mensagem com link e um assistente que qualifica."],
  ["Módulo 4", "Orçamento e proposta", "Mapa de quantidades sem números inventados e a proposta que fecha."],
  ["Módulo 5", "Página e anúncios", "Uma página por casa e vários criativos a partir de um só vídeo."],
];

const FAQ = [
  ["Preciso de saber programar?", "Não. Usamos ferramentas de conversa com IA (Claude ou ChatGPT), um editor de vídeo no telemóvel (CapCut) e uma ferramenta de respostas automáticas para o Instagram. Copias o prompt, colas e trocas os teus dados."],
  ["Que ferramentas tenho de pagar à parte?", "Depende do que já usas. Uma IA de conversa (há planos gratuitos e pagos) chega para começar. Na aula 0.2 mostramos para que serve cada uma; confirma os preços no site de cada ferramenta, porque mudam."],
  ["Serve para quem está no Brasil?", "Sim. Os exemplos são de uma construtora em Portugal, mas os prompts têm a opção de tratamento por tu ou você e pedem as regras do teu país ou município, em vez de assumirem as portuguesas."],
  ["Serve para arquitetos e corretores?", "Sim. Os módulos de conteúdo, imagens a partir da planta, atendimento e página de venda servem a quem vende casas ou projetos, não só a quem constrói."],
  ["Qual é a diferença entre Essencial e Completo?", "O Essencial ensina o sistema com as ferramentas que já existem. O Completo junta o módulo 6: o nosso fluxo do n8n para responderes no Instagram sem plataformas pagas, e o instalador da GPU para fazeres vídeos com o teu avatar pagando só as horas que usas. O Completo é mais técnico."],
  ["Como recebo o acesso?", "Logo a seguir ao pagamento abre-se a área de alunos e enviamos o link para o teu email. As aulas são escritas, passo a passo, e o kit descarrega-se num ficheiro ZIP."],
  ["Vou ter resultados garantidos?", "Não prometemos números de vendas. Ensinamos o sistema que usamos numa construtora real; o resultado depende do teu mercado, das tuas casas e de aplicares o que aprendes."],
];

export default function ConstrutoraComIA() {
  return (
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.heroTxt}>
          <span className={s.pill}>Curso + kit de ferramentas · para quem constrói ou vende casas</span>
          <h1>Põe a IA a trabalhar na tua construtora: <em>conteúdo, atendimento e orçamentos.</em></h1>
          <p className={s.lead}>O sistema que usamos na OBRASNET, uma construtora de casas em aço leve na Grande Lisboa, explicado passo a passo: Reels de casas que as pessoas partilham, imagens da casa a partir da planta, respostas automáticas a quem pede informação e orçamentos sem esquecer capítulos.</p>
          <Comprar />
          <p className={s.nota}>{MODULOS.length} módulos · {TOTAL_AULAS} aulas · kit com 12 prompts mestre · acesso imediato · <a href="#comprar" style={{ color: "#8fd0ee" }}>ver as 2 versões</a></p>
        </div>
        <div className={s.vsl}>
          <video src="https://midia.dy3pb5.easypanel.host/reels/vsl_construtora_com_ia.mp4" poster="/construtora-com-ia/vsl-capa.jpg" controls playsInline preload="metadata" />
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O problema</span>
        <h2>Passas o dia na obra. À noite ainda tens de vender.</h2>
        <div className={s.medos}>
          <div><h3>Mensagens sem resposta</h3><p>Quem pergunta às 23h e só recebe resposta dois dias depois já falou com outro construtor.</p></div>
          <div><h3>Conteúdo que não sai</h3><p>Sabes que devias publicar, mas não tens tempo para gravar, escrever e editar todas as semanas.</p></div>
          <div><h3>Orçamentos que comem horas</h3><p>Medir, contar e escrever a proposta à mão, e mesmo assim esquecer um capítulo que depois paga a tua margem.</p></div>
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Feito numa construtora real</span>
        <h2>Não é teoria: é o que está no ar</h2>
        <div className={s.provas}>
          {PROVAS.map(([f, t, d]) => (
            <figure key={f}><Image src={`/construtora-com-ia/${f}.webp`} alt={t} width={780} height={1300} sizes="(max-width: 900px) 100vw, 33vw" /><figcaption><b>{t}</b>{d}</figcaption></figure>
          ))}
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O que vais montar</span>
        <h2>5 peças, pela ordem em que dão resultado</h2>
        <div className={s.beneficios}>
          {BENEFICIOS.map(([k, t, d]) => (<div key={t}><b>{k}</b><h3>{t}</h3><p>{d}</p></div>))}
        </div>
      </section>

      <section id="programa" className={s.bloco}>
        <span className={s.kicker}>Programa</span>
        <h2>As {TOTAL_AULAS} aulas</h2>
        <div className={s.faq}>
          {MODULOS.map((m, i) => (
            <details key={m.id} open={i === 1}>
              <summary>Módulo {i} · {m.titulo} <small className={s.min}>{m.aulas.length} aulas{m.completo ? " · versão Completo" : ""}</small></summary>
              <ul style={{ color: "#c9d1da", lineHeight: 1.7, marginTop: ".6rem" }}>{m.aulas.map((a) => (<li key={a.id}>{a.titulo} <small className={s.min}>{a.min} min</small></li>))}</ul>
            </details>
          ))}
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Kit incluído</span>
        <h2>12 prompts mestre, prontos a colar</h2>
        <ol className={s.caps}>
          {["Guião de Reel \"casa no terreno\"", "Ganchos e legenda que fazem partilhar", "Ler e conferir uma planta", "Imagens realistas da mesma casa", "Assistente de atendimento", "Respostas a comentários e críticas", "Mensagens de seguimento", "Mapa de quantidades sem números inventados", "Conferir um orçamento", "Proposta comercial que fecha", "Página de venda de um modelo de casa", "Criativos de anúncio a partir de um vídeo"].map((t, i) => (
            <li key={t}><b>{String(i + 1).padStart(2, "0")}</b><div><h3>{t}</h3></div></li>
          ))}
        </ol>
        <p className={s.nota}>Todos trazem a mesma regra: a IA não inventa preços, áreas nem normas. O que não tem fonte fica marcado para confirmares.</p>
      </section>

      <section className={s.bloco}>
        <div className={s.dois}>
          <div className={s.sim}><h3>É para ti se…</h3><ul>
            <li>Tens uma construtora, empreitada ou serralharia e queres mais pedidos sem contratar uma agência.</li>
            <li>És arquiteto ou corretor e vendes casas ou projetos.</li>
            <li>Respondes a mensagens à noite e perdes clientes por demorar.</li>
            <li>Queres orçamentos mais rápidos sem perder rigor.</li>
          </ul></div>
          <div className={s.nao}><h3>Não é para ti se…</h3><ul>
            <li>Procuras uma fórmula de vendas garantidas sem trabalho.</li>
            <li>Queres que alguém faça tudo por ti (para isso temos serviços à parte).</li>
            <li>Não estás disposto a testar e a medir o que publicas.</li>
          </ul></div>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.autor}>
          <span className={s.kicker}>Quem ensina</span>
          <h2>Flaviano Souza, OBRASNET</h2>
          <p>Fundou a OBRASNET em 2016 e constrói moradias em Light Steel Frame na Grande Lisboa. Montou dentro da própria construtora os assistentes de IA que fazem o conteúdo do <a href="https://www.instagram.com/obras_net/" target="_blank" rel="noopener">@obras_net</a>, respondem aos contactos, preparam orçamentos e criam as páginas de venda de <a href="https://casaslsf.com" target="_blank" rel="noopener">casaslsf.com</a>. Este curso é esse sistema, explicado para qualquer construtora.</p>
        </div>
      </section>

      <section id="comprar" className={s.bloco}>
        <span className={s.kicker}>Escolhe a tua versão</span>
        <h2>Duas versões, pagamento único</h2>
        <div className={s.planos}>
          <div className={s.oferta}>
            <span className={s.kicker}>Essencial</span>
            <h3>Curso + kit de prompts</h3>
            <ul>
              <li>Módulos 0 a 5: {TOTAL_AULAS - 6} aulas passo a passo</li>
              <li>Kit com 12 prompts mestre, prontos a colar</li>
              <li>Conteúdo, imagens, atendimento, orçamentos, páginas e anúncios</li>
              <li>Acesso imediato, com o link no teu email</li>
            </ul>
            <Comprar caixa plano="essencial" />
          </div>
          <div className={`${s.oferta} ${s.destaque}`}>
            <span className={s.selo}>Sem mensalidades de plataformas</span>
            <span className={s.kicker}>Completo</span>
            <h3>Tudo do Essencial + a tua própria máquina</h3>
            <ul>
              <li>Tudo da versão Essencial</li>
              <li>Módulo 6: 6 aulas técnicas, passo a passo</li>
              <li>O nosso fluxo do n8n: respostas automáticas no Instagram pela API oficial da Meta</li>
              <li>O instalador da GPU de um comando e o fluxo do avatar com o prompt que funciona</li>
              <li>Pagas o servidor e as horas de GPU; deixas de pagar plataformas mensais</li>
            </ul>
            <Comprar caixa plano="completo" />
          </div>
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Perguntas</span>
        <h2>Antes de entrares</h2>
        <div className={s.faq}>{FAQ.map(([q, r]) => (<details key={q}><summary>{q}</summary><p>{r}</p></details>))}</div>
      </section>

      <footer className={s.rodape}>OBRASNET UNIP LDA · construção em aço leve desde 2016 · <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a></footer>
      <BarraFixa />
    </main>
  );
}
