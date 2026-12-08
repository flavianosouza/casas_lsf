// Conteúdo das aulas da "Construtora com IA". Só é mostrado na área de alunos, depois de confirmado o pagamento.
// Cada aula: passos curtos + o ficheiro do kit a usar. Sem números inventados.

export type Aula = { id: string; titulo: string; min: number; corpo: string };
export type Modulo = { id: string; titulo: string; resumo: string; aulas: Aula[] };

export const MODULOS: Modulo[] = [
  {
    id: "m0", titulo: "Começar", resumo: "O que vais montar e as ferramentas de que precisas.",
    aulas: [
      { id: "m0a1", titulo: "O que é uma construtora com IA", min: 5, corpo: `
<p>Uma construtora com IA não é uma construtora sem pessoas. É uma construtora onde as tarefas repetitivas de marketing, atendimento e orçamento são feitas por assistentes de IA, e as pessoas ficam com o que só elas sabem fazer: decidir, visitar a obra, fechar o negócio.</p>
<p>Neste curso montas 5 peças, pela ordem em que dão resultado:</p>
<ol><li><b>Conteúdo que vende</b>: Reels de casas que as pessoas partilham.</li><li><b>Da planta à imagem</b>: mostrar a casa antes de existir.</li><li><b>Atendimento automático</b>: ninguém fica sem resposta.</li><li><b>Orçamento e proposta</b>: mais rápidos e sem esquecer capítulos.</li><li><b>Página de venda e anúncios</b>: transformar visualizações em pedidos.</li></ol>
<p>Tudo o que mostramos é o que fazemos todos os dias na OBRASNET, uma construtora de casas em aço leve na Grande Lisboa, com a conta @obras_net.</p>
<div class="dica"><b>Regra que atravessa o curso:</b> a IA não inventa números. Preços, áreas, prazos e normas vêm de ti ou de uma fonte que possas mostrar. Todos os prompts do kit já trazem esta regra.</div>` },
      { id: "m0a2", titulo: "As ferramentas e o que custam", min: 6, corpo: `
<p>Usamos só ferramentas que qualquer pessoa consegue usar no telemóvel ou no computador. Não precisas de programar.</p>
<table><tr><th>Para quê</th><th>Ferramenta</th><th>Nota</th></tr>
<tr><td>Escrever (guiões, respostas, orçamentos)</td><td>Claude ou ChatGPT</td><td>Os planos pagos leem PDFs e imagens maiores</td></tr>
<tr><td>Imagens da casa</td><td>ChatGPT Imagens, Gemini, Midjourney ou outra</td><td>Usa a que já tens</td></tr>
<tr><td>Montar o vídeo</td><td>CapCut</td><td>Legendas automáticas</td></tr>
<tr><td>Voz (opcional)</td><td>ElevenLabs</td><td>Só com a tua própria voz e autorização</td></tr>
<tr><td>Respostas automáticas no Instagram</td><td>ManyChat ou semelhante</td><td>Palavra-chave no comentário → mensagem</td></tr></table>
<p>Confirma os preços atuais no site de cada ferramenta: mudam com frequência.</p>
<div class="dica"><b>Como usar o kit:</b> descarrega o kit na página do curso. Cada ficheiro é um prompt mestre: copias, colas na IA, trocas o que está entre [parênteses retos] e envias.</div>` },
    ],
  },
  {
    id: "m1", titulo: "Conteúdo que vende", resumo: "Reels de casas que as pessoas guardam, comentam e enviam.",
    aulas: [
      { id: "m1a1", titulo: "O formato que mais funcionou: a casa no terreno", min: 8, corpo: `
<p>Na nossa conta, o formato com mais partilhas foi o "casa no terreno": a planta de uma casa num lote concreto, a casa a aparecer realista, o sol a mostrar para onde viram a sala e os quartos.</p>
<p>Porque funciona: quem tem terreno vê o seu problema resolvido ("cabe uma casa destas no meu lote?") e envia o vídeo ao marido, à mulher ou ao sócio.</p>
<h3>A anatomia</h3>
<ol><li><b>0 a 3 s</b>: a casa já em movimento e uma frase curta no ecrã. Nunca começar com "olá".</li><li><b>Problema</b>: o lote estreito, o vizinho a tapar o sol, a casa a meio do lote que desperdiça espaço.</li><li><b>Solução</b>: a planta, divisão a divisão, com o sol.</li><li><b>Gancho a meio</b>: "parece apertado? espera."</li><li><b>Prova</b>: medidas, imagens realistas, a casa à noite.</li><li><b>Fecho</b>: "Comenta [PALAVRA] e envio-te a planta" + "Envia a quem…".</li></ol>
<div class="dica">Uma imagem nova a cada 3 segundos. Se a imagem fica parada, as pessoas saem.</div>` },
      { id: "m1a2", titulo: "O guião em 5 minutos", min: 7, corpo: `
<ol><li>Abre o ficheiro <b>01 Guião de Reel</b> do kit.</li><li>Preenche os dados da casa: tipologia, lote, o que a casa resolve e a palavra para comentar.</li><li>Cola na IA e pede o guião.</li><li>Lê em voz alta. Se tropeças numa frase, pede: "torna esta frase mais curta".</li><li>Confere todos os números: se a IA escreveu um número que não deste, apaga-o.</li></ol>
<p>Uma fala de 40 a 60 segundos tem cerca de 100 a 150 palavras. Mais do que isso e ficas a falar depressa demais.</p>
<div class="dica">Guarda os guiões que deram resultado numa pasta. Na próxima casa, dá-os à IA como exemplo: "escreve no mesmo estilo deste".</div>` },
      { id: "m1a3", titulo: "Ganchos, texto no ecrã e legenda", min: 6, corpo: `
<p>Usa o ficheiro <b>02 Ganchos e legenda</b>. Pede 10 ganchos e escolhe pelo critério: "a pessoa certa pararia de fazer scroll?"</p>
<ul><li><b>Curiosidade</b>: "Este lote tem só 10 metros de frente."</li><li><b>Número concreto</b>: só números que sejam teus e verdadeiros.</li><li><b>Problema em casa</b>: "O vizinho tapa-te o sol da tarde?"</li></ul>
<p>A legenda trabalha para a pesquisa e para a partilha: as palavras que as pessoas procuram no início, uma pergunta aberta para comentarem e um pedido para enviar a alguém concreto.</p>` },
      { id: "m1a4", titulo: "Gravar ou narrar: a tua cara, a tua voz", min: 7, corpo: `
<p>Tens três caminhos, do mais simples ao mais trabalhoso:</p>
<ol><li><b>Narrar por cima das imagens</b> com o telemóvel. É o mais rápido e funciona muito bem no formato casa no terreno.</li><li><b>Voz gerada com a tua própria voz</b> (ElevenLabs). Gravas uma amostra, a ferramenta lê os teus guiões. Usa só a tua voz, com autorização.</li><li><b>Tu na obra</b>, a falar para a câmara: dá confiança, sobretudo em vídeos de prova.</li></ol>
<p>Monta no CapCut: imagens, voz, legendas automáticas (confere a ortografia), música baixa, e corta seco no fim para o vídeo recomeçar em loop.</p>
<div class="dica">Siglas e números na voz gerada: escreve-os como se leem ("três dê", "pê dê éfe") e ouve antes de publicar.</div>` },
      { id: "m1a5", titulo: "Publicar e medir o que interessa", min: 6, corpo: `
<p>Visualizações não pagam obras. Olha para estes três números em cada Reel:</p>
<ol><li><b>Partilhas</b>: alguém enviou a casa a outra pessoa. É o sinal de que o tema toca.</li><li><b>Comentários com a palavra-chave</b>: pessoas que pediram a planta. São contactos.</li><li><b>Saídas nos 3 primeiros segundos</b>: se muitas pessoas saem logo, o início não prende.</li></ol>
<p>Na nossa experiência, publicar muitos Reels no mesmo dia dividiu o alcance entre eles. Publica pouco e bem, e repete o que teve mais partilhas.</p>` },
    ],
  },
  {
    id: "m2", titulo: "Da planta à imagem", resumo: "Ler a planta com IA e mostrar a casa antes de existir.",
    aulas: [
      { id: "m2a1", titulo: "Ler e conferir uma planta com IA", min: 7, corpo: `
<p>Antes de fazer imagens ou orçamentos, confere a planta. A IA lê a imagem ou o PDF e lista divisões, áreas e dúvidas.</p>
<ol><li>Usa o ficheiro <b>03 Ler e conferir uma planta</b>.</li><li>Anexa a planta em boa resolução (PDF exportado do projeto é o melhor).</li><li>Confere a soma das áreas com a área total. Se não bate, há uma divisão mal lida.</li><li>Pede a lista de dúvidas e leva-a ao arquiteto ou ao cliente.</li></ol>
<div class="dica">A IA pode ler mal uma cota. Tudo o que for para orçamento ou para o cliente, confirma tu na planta.</div>` },
      { id: "m2a2", titulo: "Imagens realistas, sempre da mesma casa", min: 9, corpo: `
<p>O erro mais comum: cada imagem sai uma casa diferente. A solução é a <b>bíblia visual</b>: um parágrafo que descreve a casa e que se repete em todos os prompts.</p>
<ol><li>Usa o ficheiro <b>04 Imagens realistas</b>: primeiro a bíblia, depois um prompt por plano.</li><li>Gera a fachada de dia. Só quando estiver certa passas às outras.</li><li>Para a mesma fachada à noite, dá a imagem de dia como referência.</li><li>Interiores: diz para onde dá a janela, para a vista bater com a planta.</li></ol>
<p>Diz sempre ao cliente que são imagens ilustrativas do projeto.</p>` },
      { id: "m2a3", titulo: "Mostrar ao cliente: do PDF ao sim", min: 6, corpo: `
<p>As pessoas não leem plantas; imaginam casas. Junta numa só mensagem ou PDF:</p>
<ul><li>A fachada de dia e à noite.</li><li>A sala e a cozinha.</li><li>A planta com as áreas.</li><li>Uma frase sobre o sol: "a sala recebe sol durante a tarde".</li></ul>
<p>Para casas que queres vender em série, uma visita 360° (andar dentro da casa no telemóvel) faz muita diferença. Na OBRASNET fazemo-la como serviço à parte; vês um exemplo na página casaslsf.com/visita-serra.</p>` },
    ],
  },
  {
    id: "m3", titulo: "Atendimento automático", resumo: "Ninguém fica sem resposta, a qualquer hora.",
    aulas: [
      { id: "m3a1", titulo: "Comentário com palavra-chave → mensagem com link", min: 8, corpo: `
<p>É a automação que mais contactos traz: a pessoa comenta "PLANTA" e recebe logo, por mensagem, o link da página da casa.</p>
<ol><li>Cria a página da casa (módulo 5) ou usa um PDF com a planta.</li><li>Numa ferramenta de automação para Instagram (ManyChat ou semelhante), cria a regra: comentário com a palavra → resposta pública curta + mensagem privada.</li><li>Resposta pública: "Enviei-te a planta por mensagem". Não peças em público para seguirem a conta.</li><li>Mensagem privada: <b>um só link, em primeiro lugar</b>. Na nossa experiência, o segundo link da mesma mensagem não ficava clicável.</li><li>Termina com uma pergunta: "Tens terreno? Em que zona?"</li></ol>
<div class="dica">O Instagram só deixa enviar uma mensagem automática por comentário; as seguintes só depois de a pessoa responder.</div>` },
      { id: "m3a2", titulo: "O assistente que qualifica contactos", min: 9, corpo: `
<p>Com o ficheiro <b>05 Assistente de atendimento</b> crias as instruções de um assistente que responde no WhatsApp e no Instagram como a tua melhor comercial.</p>
<ol><li>Preenche a zona onde trabalhas, os links e os valores que o assistente pode dizer.</li><li>Testa tu primeiro: finge ser cliente, faz as perguntas difíceis ("quanto custa o m²?", "fazem no Algarve?").</li><li>Corrige as instruções até as respostas serem as tuas.</li><li>Liga-o ao WhatsApp e ao Instagram com uma ferramenta de automação (ManyChat, ou uma plataforma de chatbots com IA).</li></ol>
<p>Define o momento de passar a conversa a uma pessoa: terreno na zona certa + prazo + forma de pagamento.</p>` },
      { id: "m3a3", titulo: "Dúvidas técnicas e críticas nos comentários", min: 6, corpo: `
<p>Um comentário sem resposta é alcance perdido. Uma resposta genérica é pior. Usa o ficheiro <b>06 Respostas a comentários</b>:</p>
<ul><li>Pergunta técnica → resposta técnica, curta e humana.</li><li>Crítica → agradeces, respondes com um facto, não discutes. Se tiver razão, admites.</li><li>Pedido de preço → nunca em público; convidas a comentar a palavra ou a mandar mensagem.</li></ul>
<p>Dá à IA a lista de factos técnicos que podes afirmar, com fonte. Assim não inventa.</p>` },
      { id: "m3a4", titulo: "Seguimento sem ser chato", min: 5, corpo: `
<p>A maioria dos contactos não responde à primeira. O ficheiro <b>07 Mensagens de seguimento</b> escreve 4 mensagens, uma por semana: útil, prova, objeção, despedida.</p>
<p>Regras: no máximo uma por semana, nada de pressão falsa, e pára quando a pessoa pede para parar.</p>` },
    ],
  },
  {
    id: "m4", titulo: "Orçamento e proposta", resumo: "Mais rápido, sem esquecer capítulos e sem números inventados.",
    aulas: [
      { id: "m4a1", titulo: "Mapa de quantidades com IA", min: 10, corpo: `
<p>A IA mede e conta muito depressa, mas inventa com facilidade. O ficheiro <b>08 Mapa de quantidades</b> obriga cada número a ter origem: projeto, medido, fornecedor, empresa ou critério.</p>
<ol><li>Envia o PDF do projeto.</li><li>Pede primeiro a calibração da escala e a conferência das áreas.</li><li>Depois o mapa, capítulo a capítulo.</li><li>Tudo o que vier marcado como CRITÉRIO é uma pergunta, não um número.</li><li>Junta os teus preços no fim (a tua tabela fica contigo; não a coloques em sítios públicos).</li></ol>
<div class="dica">Erros que vimos em orçamentos reais: pavimento exterior com um terço da área do projeto, escadas e guardas esquecidas, portas contadas a mais. Todos se apanham contando com o projeto ao lado.</div>` },
      { id: "m4a2", titulo: "Conferir orçamentos (os teus e os dos outros)", min: 6, corpo: `
<p>O ficheiro <b>09 Conferir um orçamento</b> põe a IA do lado do cliente: capítulos em falta, linhas sem quantidade, verbas, plafonds sem regra, e as 10 perguntas a fazer.</p>
<p>Usa-o em cada orçamento teu antes de o enviar. E quando um cliente te mostrar o orçamento de outro construtor, é a melhor forma de mostrar, com calma, o que falta lá.</p>` },
      { id: "m4a3", titulo: "A proposta que fecha", min: 7, corpo: `
<p>Uma proposta que fecha responde às dúvidas antes de serem feitas. O ficheiro <b>10 Proposta comercial</b> monta-a nesta ordem: capa com a imagem da casa, resumo numa página (valor com IVA, prazo, pagamentos), mapa, incluído e excluído, pagamentos por fase concluída, provas reais e aceitação.</p>
<p>Passa o texto para um documento com o teu logótipo e exporta em PDF.</p>
<div class="dica">Pagamentos por fase de obra concluída, não por datas: o cliente confia mais e o banco consegue acompanhar.</div>` },
    ],
  },
  {
    id: "m5", titulo: "Página de venda e anúncios", resumo: "Transformar visualizações em pedidos.",
    aulas: [
      { id: "m5a1", titulo: "A página de um modelo de casa", min: 8, corpo: `
<p>Cada casa que mostras num Reel merece uma página: é para lá que a mensagem automática envia as pessoas.</p>
<ol><li>Usa o ficheiro <b>11 Página de venda</b> para o texto.</li><li>Faz a página num construtor de sites sem programação (o que já usas: WordPress, Wix, Hostinger, Carrd…).</li><li>Uma página, um objetivo: um botão principal, repetido no fim.</li><li>Coloca as imagens, a planta, o que inclui e as perguntas frequentes.</li><li>Mede: quantas pessoas chegam pela mensagem e quantas clicam no botão.</li></ol>` },
      { id: "m5a2", titulo: "Vários criativos a partir de um só vídeo", min: 8, corpo: `
<p>Nos anúncios, um só vídeo raramente chega. O ficheiro <b>12 Criativos de anúncio</b> transforma um vídeo em 8 criativos: aberturas diferentes, versões curtas e completas.</p>
<ol><li>Corta as versões no CapCut a partir do mesmo vídeo.</li><li>Junta-as num só conjunto de anúncios: o Meta dá mais orçamento aos que funcionam.</li><li>Ao fim de alguns dias, corta os piores e faz variações dos melhores.</li></ol>` },
      { id: "m5a3", titulo: "O número que decide: custo por contacto", min: 6, corpo: `
<p>Antes de aumentar o orçamento, responde a uma pergunta: <b>quanto me custa cada contacto e quantos contactos preciso para fechar uma obra?</b></p>
<p>Exemplo de conta (com números teus): se cada contacto custar X e fechares 1 obra a cada Y contactos, cada obra custa X × Y em anúncios. Compara com a margem da obra. Se compensar, aumenta aos poucos; se não, melhora primeiro o vídeo, a página ou o atendimento.</p>
<div class="dica">Só escala o que já dá resultado. Mais dinheiro num anúncio fraco é só mais dinheiro perdido.</div>` },
    ],
  },
];

export const TOTAL_AULAS = MODULOS.reduce((a, m) => a + m.aulas.length, 0);
