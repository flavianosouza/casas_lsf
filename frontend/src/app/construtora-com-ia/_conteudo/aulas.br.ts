// Textos das aulas em português do Brasil. Mesmos ids do aulas.ts; {{L1}}, {{L2}} são os links da aula original, pela ordem.
import type { Traducao } from "./traducoes";

export const BR: Traducao = {
  modulos: {
    m0: { titulo: "Começar", resumo: "O que você vai montar e as ferramentas de que precisa." },
    m1: { titulo: "Conteúdo que vende", resumo: "Reels de casas que as pessoas salvam, comentam e enviam." },
    m2: { titulo: "Da planta à imagem", resumo: "Ler a planta com IA e mostrar a casa antes de existir." },
    m3: { titulo: "Atendimento automático", resumo: "Ninguém fica sem resposta, a qualquer hora." },
    m4: { titulo: "Orçamento e proposta", resumo: "Mais rápido, sem esquecer capítulos e sem números inventados." },
    m5: { titulo: "Página de venda e anúncios", resumo: "Transformar visualizações em pedidos." },
    m6: { titulo: "A sua própria máquina", resumo: "Respostas automáticas e avatar sem mensalidades de plataformas (versão Completo)." },
  },
  aulas: {
    m0a1: { titulo: "O que é uma construtora com IA", corpo: `
<p>Uma construtora com IA não é uma construtora sem pessoas. É uma construtora onde as tarefas repetitivas de marketing, atendimento e orçamento são feitas por assistentes de IA, e as pessoas ficam com o que só elas sabem fazer: decidir, visitar a obra, fechar o negócio.</p>
<p>Neste curso você monta 5 peças, na ordem em que dão resultado:</p>
<ol><li><b>Conteúdo que vende</b>: Reels de casas que as pessoas compartilham.</li><li><b>Da planta à imagem</b>: mostrar a casa antes de existir.</li><li><b>Atendimento automático</b>: ninguém fica sem resposta.</li><li><b>Orçamento e proposta</b>: mais rápidos e sem esquecer capítulos.</li><li><b>Página de venda e anúncios</b>: transformar visualizações em pedidos.</li></ol>
<p>Tudo o que mostramos é o que fazemos todos os dias na OBRASNET, uma construtora de casas em steel frame na Grande Lisboa, em Portugal, com a conta @obras_net.</p>
<div class="dica"><b>Regra que atravessa o curso:</b> a IA não inventa números. Preços, áreas, prazos e normas vêm de você ou de uma fonte que você possa mostrar. Todos os prompts do kit já trazem essa regra.</div>` },
    m0a2: { titulo: "As ferramentas e o que custam", corpo: `
<p>Usamos só ferramentas que qualquer pessoa consegue usar no celular ou no computador. Você não precisa programar.</p>
<table><tr><th>Para quê</th><th>Ferramenta</th><th>Nota</th></tr>
<tr><td>Escrever (roteiros, respostas, orçamentos)</td><td>Claude ou ChatGPT</td><td>Os planos pagos leem PDFs e imagens maiores</td></tr>
<tr><td>Imagens da casa</td><td>ChatGPT Imagens, Gemini, Midjourney ou outra</td><td>Use a que você já tem</td></tr>
<tr><td>Montar o vídeo</td><td>CapCut</td><td>Legendas automáticas</td></tr>
<tr><td>Voz (opcional)</td><td>ElevenLabs</td><td>Só com a sua própria voz e autorização</td></tr>
<tr><td>Respostas automáticas no Instagram</td><td>ManyChat ou semelhante</td><td>Palavra-chave no comentário → mensagem</td></tr></table>
<p>Confirme os preços atuais no site de cada ferramenta: mudam com frequência.</p>
<div class="dica"><b>Como usar o kit:</b> baixe o kit na página do curso. Cada arquivo é um prompt mestre: você copia, cola na IA, troca o que está entre [colchetes] e envia.</div>` },
    m1a1: { titulo: "O formato que mais funcionou: a casa no terreno", corpo: `
<p>Na nossa conta, o formato com mais compartilhamentos foi o "casa no terreno": a planta de uma casa em um lote concreto, a casa aparecendo realista, o sol mostrando para onde ficam a sala e os quartos.</p>
<p>Por que funciona: quem tem terreno vê o seu problema resolvido ("cabe uma casa dessas no meu lote?") e envia o vídeo para o marido, para a esposa ou para o sócio.</p>
<h3>A anatomia</h3>
<ol><li><b>0 a 3 s</b>: a casa já em movimento e uma frase curta na tela. Nunca começar com "olá".</li><li><b>Problema</b>: o lote estreito, o vizinho tapando o sol, a casa no meio do lote desperdiçando espaço.</li><li><b>Solução</b>: a planta, cômodo a cômodo, com o sol.</li><li><b>Gancho no meio</b>: "parece apertado? espere."</li><li><b>Prova</b>: medidas, imagens realistas, a casa à noite.</li><li><b>Fechamento</b>: "Comente [PALAVRA] e eu te envio a planta" + "Envie para quem…".</li></ol>
<div class="dica">Uma imagem nova a cada 3 segundos. Se a imagem fica parada, as pessoas saem.</div>` },
    m1a2: { titulo: "O roteiro em 5 minutos", corpo: `
<ol><li>Abra o arquivo <b>01 Roteiro de Reel</b> do kit.</li><li>Preencha os dados da casa: tipo de casa, lote, o que a casa resolve e a palavra para comentar.</li><li>Cole na IA e peça o roteiro.</li><li>Leia em voz alta. Se tropeçar em uma frase, peça: "deixe esta frase mais curta".</li><li>Confira todos os números: se a IA escreveu um número que você não deu, apague.</li></ol>
<p>Uma fala de 40 a 60 segundos tem cerca de 100 a 150 palavras. Mais do que isso e você acaba falando rápido demais.</p>
<div class="dica">Guarde os roteiros que deram resultado em uma pasta. Na próxima casa, entregue para a IA como exemplo: "escreva no mesmo estilo deste".</div>` },
    m1a3: { titulo: "Ganchos, texto na tela e legenda", corpo: `
<p>Use o arquivo <b>02 Ganchos e legenda</b>. Peça 10 ganchos e escolha pelo critério: "a pessoa certa pararia de rolar a tela?"</p>
<ul><li><b>Curiosidade</b>: "Este lote tem só 10 metros de frente."</li><li><b>Número concreto</b>: só números que sejam seus e verdadeiros.</li><li><b>Problema em casa</b>: "O vizinho tapa o seu sol da tarde?"</li></ul>
<p>A legenda trabalha para a busca e para o compartilhamento: as palavras que as pessoas procuram no início, uma pergunta aberta para comentarem e um pedido para enviar a alguém concreto.</p>` },
    m1a4: { titulo: "Gravar ou narrar: o seu rosto, a sua voz", corpo: `
<p>Você tem três caminhos, do mais simples ao mais trabalhoso:</p>
<ol><li><b>Narrar por cima das imagens</b> com o celular. É o mais rápido e funciona muito bem no formato casa no terreno.</li><li><b>Voz gerada com a sua própria voz</b> (ElevenLabs). Você grava uma amostra, a ferramenta lê os seus roteiros. Use só a sua voz, com autorização.</li><li><b>Você na obra</b>, falando para a câmera: passa confiança, principalmente em vídeos de prova.</li></ol>
<p>Monte no CapCut: imagens, voz, legendas automáticas (confira a ortografia), música baixa, e corte seco no fim para o vídeo recomeçar em loop.</p>
<div class="dica">Siglas e números na voz gerada: escreva como se leem ("três dê", "pê dê éfe") e ouça antes de publicar.</div>` },
    m1a5: { titulo: "Publicar e medir o que interessa", corpo: `
<p>Visualizações não pagam obras. Olhe para estes três números em cada Reel:</p>
<ol><li><b>Compartilhamentos</b>: alguém enviou a casa para outra pessoa. É o sinal de que o tema toca.</li><li><b>Comentários com a palavra-chave</b>: pessoas que pediram a planta. São contatos.</li><li><b>Saídas nos 3 primeiros segundos</b>: se muitas pessoas saem logo, o início não prende.</li></ol>
<p>Na nossa experiência, publicar muitos Reels no mesmo dia dividiu o alcance entre eles. Publique pouco e bem, e repita o que teve mais compartilhamentos.</p>` },
    m2a1: { titulo: "Ler e conferir uma planta com IA", corpo: `
<p>Antes de fazer imagens ou orçamentos, confira a planta. A IA lê a imagem ou o PDF e lista cômodos, áreas e dúvidas.</p>
<ol><li>Use o arquivo <b>03 Ler e conferir uma planta</b>.</li><li>Anexe a planta em boa resolução (o PDF exportado do projeto é o melhor).</li><li>Confira a soma das áreas com a área total. Se não bate, há um cômodo mal lido.</li><li>Peça a lista de dúvidas e leve ao arquiteto ou ao cliente.</li></ol>
<div class="dica">A IA pode ler errado uma cota. Tudo o que for para orçamento ou para o cliente, confirme você na planta.</div>` },
    m2a2: { titulo: "Imagens realistas, sempre da mesma casa", corpo: `
<p>O erro mais comum: em cada imagem sai uma casa diferente. A solução é a <b>bíblia visual</b>: um parágrafo que descreve a casa e que se repete em todos os prompts.</p>
<ol><li>Use o arquivo <b>04 Imagens realistas</b>: primeiro a bíblia, depois um prompt por plano.</li><li>Gere a fachada de dia. Só quando estiver certa você passa para as outras.</li><li>Para a mesma fachada à noite, entregue a imagem de dia como referência.</li><li>Interiores: diga para onde dá a janela, para a vista bater com a planta.</li></ol>
<p>Diga sempre ao cliente que são imagens ilustrativas do projeto.</p>` },
    m2a3: { titulo: "Mostrar ao cliente: do PDF ao sim", corpo: `
<p>As pessoas não leem plantas; imaginam casas. Junte em uma só mensagem ou PDF:</p>
<ul><li>A fachada de dia e à noite.</li><li>A sala e a cozinha.</li><li>A planta com as áreas.</li><li>Uma frase sobre o sol: "a sala recebe sol durante a tarde".</li></ul>
<p>Para casas que você quer vender em série, um tour 360° (andar dentro da casa pelo celular) faz muita diferença. Na OBRASNET fazemos isso como serviço à parte; veja um exemplo na página casaslsf.com/visita-serra.</p>` },
    m3a1: { titulo: "Comentário com palavra-chave → mensagem com link", corpo: `
<p>É a automação que mais contatos traz: a pessoa comenta "PLANTA" e recebe na hora, por mensagem, o link da página da casa.</p>
<ol><li>Crie a página da casa (módulo 5) ou use um PDF com a planta.</li><li>Em uma ferramenta de automação para Instagram (ManyChat ou semelhante), crie a regra: comentário com a palavra → resposta pública curta + mensagem privada.</li><li>Resposta pública: "Te enviei a planta por mensagem". Não peça em público para seguirem a conta.</li><li>Mensagem privada: <b>um só link, em primeiro lugar</b>. Na nossa experiência, o segundo link da mesma mensagem não ficava clicável.</li><li>Termine com uma pergunta: "Você tem terreno? Em que região?"</li></ol>
<div class="dica">O Instagram só deixa enviar uma mensagem automática por comentário; as seguintes só depois que a pessoa responder.</div>` },
    m3a2: { titulo: "O assistente que qualifica contatos", corpo: `
<p>Com o arquivo <b>05 Assistente de atendimento</b> você cria as instruções de um assistente que responde no WhatsApp e no Instagram como a sua melhor vendedora.</p>
<ol><li>Preencha a região onde você trabalha, os links e os valores que o assistente pode dizer.</li><li>Teste você primeiro: finja ser cliente, faça as perguntas difíceis ("quanto custa o m²?", "vocês constroem na minha cidade?").</li><li>Corrija as instruções até as respostas serem as suas.</li><li>Ligue o assistente ao WhatsApp e ao Instagram com uma ferramenta de automação (ManyChat, ou uma plataforma de chatbots com IA).</li></ol>
<p>Defina o momento de passar a conversa para uma pessoa: terreno na região certa + prazo + forma de pagamento.</p>` },
    m3a3: { titulo: "Dúvidas técnicas e críticas nos comentários", corpo: `
<p>Um comentário sem resposta é alcance perdido. Uma resposta genérica é pior. Use o arquivo <b>06 Respostas a comentários</b>:</p>
<ul><li>Pergunta técnica → resposta técnica, curta e humana.</li><li>Crítica → você agradece, responde com um fato, não discute. Se a pessoa tiver razão, admite.</li><li>Pedido de preço → nunca em público; convide a comentar a palavra ou a mandar mensagem.</li></ul>
<p>Entregue para a IA a lista de fatos técnicos que você pode afirmar, com fonte. Assim ela não inventa.</p>` },
    m3a4: { titulo: "Acompanhamento sem ser chato", corpo: `
<p>A maioria dos contatos não responde na primeira vez. O arquivo <b>07 Mensagens de acompanhamento</b> escreve 4 mensagens, uma por semana: útil, prova, objeção, despedida.</p>
<p>Regras: no máximo uma por semana, nada de pressão falsa, e pare quando a pessoa pedir para parar.</p>` },
    m4a1: { titulo: "Levantamento de quantitativos com IA", corpo: `
<p>A IA mede e conta muito rápido, mas inventa com facilidade. O arquivo <b>08 Levantamento de quantitativos</b> obriga cada número a ter origem: projeto, medido, fornecedor, empresa ou critério.</p>
<ol><li>Envie o PDF do projeto.</li><li>Peça primeiro a calibração da escala e a conferência das áreas.</li><li>Depois o levantamento, capítulo a capítulo.</li><li>Tudo o que vier marcado como CRITÉRIO é uma pergunta, não um número.</li><li>Junte os seus preços no fim (a sua tabela fica com você; não coloque em lugares públicos).</li></ol>
<div class="dica">Erros que vimos em orçamentos reais: piso externo com um terço da área do projeto, escadas e guarda-corpos esquecidos, portas contadas a mais. Todos aparecem quando você conta com o projeto ao lado.</div>` },
    m4a2: { titulo: "Conferir orçamentos (os seus e os dos outros)", corpo: `
<p>O arquivo <b>09 Conferir um orçamento</b> coloca a IA do lado do cliente: capítulos que faltam, linhas sem quantidade, verbas fechadas, tetos de valor sem regra, e as 10 perguntas a fazer.</p>
<p>Use em cada orçamento seu antes de enviar. E quando um cliente te mostrar o orçamento de outro construtor, é a melhor forma de mostrar, com calma, o que está faltando ali.</p>` },
    m4a3: { titulo: "A proposta que fecha", corpo: `
<p>Uma proposta que fecha responde às dúvidas antes de serem feitas. O arquivo <b>10 Proposta comercial</b> monta a proposta nesta ordem: capa com a imagem da casa, resumo em uma página (valor total com impostos, prazo, pagamentos), levantamento de quantitativos, incluído e excluído, pagamentos por fase concluída, provas reais e aceitação.</p>
<p>Passe o texto para um documento com o seu logotipo e exporte em PDF.</p>
<div class="dica">Pagamentos por fase de obra concluída, não por datas: o cliente confia mais e o banco consegue acompanhar.</div>` },
    m5a1: { titulo: "A página de um modelo de casa", corpo: `
<p>Cada casa que você mostra em um Reel merece uma página: é para lá que a mensagem automática envia as pessoas.</p>
<ol><li>Use o arquivo <b>11 Página de venda</b> para o texto.</li><li>Faça a página em um construtor de sites sem programação (o que você já usa: WordPress, Wix, Hostinger, Carrd…). Se ainda não tem hospedagem, usamos a Hostinger: <a href="{{L1}}" target="_blank" rel="noopener">hospedagem, email profissional e email marketing com desconto</a> Se você já tem várias páginas e muito tráfego, há a versão maior: <a href="{{L2}}" target="_blank" rel="noopener">hospedagem cloud com desconto</a>. (Links de indicação: a OBRASNET recebe uma comissão, sem custo extra para você.)</li><li>Uma página, um objetivo: um botão principal, repetido no fim.</li><li>Coloque as imagens, a planta, o que inclui e as perguntas frequentes.</li><li>Meça: quantas pessoas chegam pela mensagem e quantas clicam no botão.</li></ol>` },
    m5a2: { titulo: "Vários criativos a partir de um só vídeo", corpo: `
<p>Nos anúncios, um só vídeo raramente basta. O arquivo <b>12 Criativos de anúncio</b> transforma um vídeo em 8 criativos: aberturas diferentes, versões curtas e completas.</p>
<ol><li>Corte as versões no CapCut a partir do mesmo vídeo.</li><li>Junte tudo em um só conjunto de anúncios: a Meta dá mais orçamento aos que funcionam.</li><li>Depois de alguns dias, corte os piores e faça variações dos melhores.</li></ol>` },
    m5a3: { titulo: "O número que decide: custo por contato", corpo: `
<p>Antes de aumentar o orçamento, responda a uma pergunta: <b>quanto me custa cada contato e de quantos contatos eu preciso para fechar uma obra?</b></p>
<p>Exemplo de conta (com os seus números): se cada contato custar X e você fechar 1 obra a cada Y contatos, cada obra custa X × Y em anúncios. Compare com a margem da obra. Se compensar, aumente aos poucos; se não, melhore primeiro o vídeo, a página ou o atendimento.</p>
<div class="dica">Só escale o que já dá resultado. Mais dinheiro em um anúncio fraco é só mais dinheiro perdido.</div>` },
    m6a1: { titulo: "Por que ter a sua própria máquina", corpo: `
<p>As ferramentas de respostas automáticas e de avatar cobram todos os meses. Neste módulo você monta o mesmo sistema que usamos na OBRASNET: as respostas aos comentários e às mensagens rodam no <b>n8n</b>, instalado em um servidor seu, e o avatar é gerado em uma <b>GPU alugada por hora</b>, só quando você precisa.</p>
<table><tr><th>Peça</th><th>Onde roda</th><th>O que você paga</th></tr>
<tr><td>Respostas no Instagram</td><td>n8n em uma VPS</td><td>A VPS, por mês (aula 6.2)</td></tr>
<tr><td>Textos com IA (opcional)</td><td>API da IA que você escolher</td><td>Por uso</td></tr>
<tr><td>Vídeo com o seu avatar</td><td>ComfyUI em uma GPU alugada</td><td>Só as horas que você usa</td></tr></table>
<div class="dica">Não é "custo zero": você paga o servidor e as horas de GPU. Deixa de pagar mensalidades de plataformas e fica dono do sistema.</div>
<p>Este módulo é mais técnico. Faça um passo de cada vez e não pule as verificações no fim de cada aula.</p>` },
    m6a2: { titulo: "Instalar o n8n em uma VPS", corpo: `
<ol><li>Compre uma VPS. Usamos a Hostinger; o plano <b>KVM 2</b> é suficiente para começar. Com o nosso link você tem desconto: <a href="{{L1}}" target="_blank" rel="noopener">alugar a VPS KVM 2</a>. (É um link de indicação: a OBRASNET recebe uma comissão, sem custo extra para você.)</li>
<li>Na escolha do sistema, escolha o modelo com o <b>n8n</b> já instalado (aparece na lista de aplicativos da VPS). Se não aparecer, escolha Ubuntu e instale o n8n com Docker, seguindo a documentação oficial do n8n.</li>
<li>Abra o endereço que o painel te dá e crie a conta de administrador do n8n.</li>
<li>Ligue um domínio seu (ex.: n8n.sua-empresa.com) com HTTPS. A Meta só aceita webhooks com HTTPS.</li></ol>
<div class="dica"><b>Verificação:</b> você abre https://o-seu-n8n/ no celular e vê a tela de login do n8n com o cadeado do HTTPS.</div>` },
    m6a3: { titulo: "Ligar o Instagram à API oficial da Meta", corpo: `
<ol><li>A conta do Instagram tem de ser <b>Profissional</b> (Empresa ou Criador de conteúdo).</li>
<li>Em developers.facebook.com crie um app do tipo <b>Empresa</b> e adicione o produto <b>Instagram</b> → "API com login do Instagram".</li>
<li>Adicione a sua conta do Instagram e gere o <b>token de acesso</b>. Peça as permissões de comentários e de mensagens (instagram_business_manage_comments e instagram_business_manage_messages).</li>
<li>Guarde o token em um lugar seguro. Nunca coloque em um vídeo, em uma captura de tela nem em uma mensagem.</li>
<li>Para responder a comentários de qualquer pessoa, o app tem de estar publicado (modo Live). Siga o que o painel da Meta pedir para as permissões; pode pedir verificação da empresa.</li></ol>
<div class="dica">O token de longa duração dura cerca de 60 dias. Coloque um lembrete para renovar, ou crie no n8n um pequeno fluxo que renova sozinho.</div>` },
    m6a4: { titulo: "Importar o fluxo de respostas automáticas", corpo: `
<ol><li>Baixe o <b>kit Completo</b> e abra o arquivo fluxo_n8n_respostas_instagram.json no n8n: Workflows → Import from file.</li>
<li>Crie a credencial <b>Header Auth</b>: Name <code>Authorization</code>, Value <code>Bearer</code> + espaço + o seu token. Escolha essa credencial nos nós "Resposta pública" e "Mensagem privada".</li>
<li>No nó "Confirmar token", troque <code>muda-este-texto</code> por um texto seu.</li>
<li>No nó "Palavras-chave", escreva as suas palavras, as respostas públicas e as mensagens privadas (um só link, em primeiro lugar).</li>
<li>Ative o fluxo. No painel da Meta → Webhooks, cole o endereço de produção do webhook (termina em /webhook/instagram-comentarios), o mesmo texto do passo 3, e assine o campo <b>comments</b>.</li></ol>
<div class="dica"><b>Verificação:</b> com outra conta, comente uma das suas palavras em um post seu. Em segundos você tem a resposta pública e a mensagem privada. Se não, abra "Executions" no n8n e veja em que nó parou.</div>` },
    m6a5: { titulo: "Alugar a GPU e instalar o avatar com um comando", corpo: `
<ol><li>Alugue uma GPU por hora (usamos a Hostinger, no painel → GPU). Escolha uma placa com <b>pelo menos 32 GB</b> de memória de vídeo e 64 GB de RAM; com 96 GB (RTX PRO 6000) não há problemas de memória. Veja o preço por hora no painel antes de criar.</li>
<li>Sistema: <b>Ubuntu 24.04</b>. Adicione a sua chave SSH ao criar a máquina.</li>
<li>Copie para a máquina o <b>instalar_gpu.sh</b> e o <b>workflow_avatar_minimax_h3_api.json</b> do kit e rode: <code>nohup bash ~/instalar_gpu.sh &gt; ~/install.log 2&gt;&amp;1 &amp;</code></li>
<li>Em cerca de 10 a 60 minutos (depende da velocidade da máquina) o ComfyUI fica pronto com o MiniMax H3.</li>
<li>Para abrir o ComfyUI no seu computador: <code>ssh -p PORTA -L 8188:127.0.0.1:8188 ubuntu@IP</code> e depois http://127.0.0.1:8188 no navegador.</li></ol>
<div class="dica"><b>Apague a máquina quando terminar.</b> Uma GPU ligada sem trabalho continua cobrando. Salve primeiro os vídeos no seu computador.</div>` },
    m6a6: { titulo: "Gerar o vídeo com o seu avatar", corpo: `
<ol><li><b>Voz primeiro.</b> Gere a fala com a sua voz clonada (ElevenLabs, só a sua voz e com autorização) e corte por frases, em pedaços de 5 a 10 segundos.</li>
<li>Envie para a pasta <code>ComfyUI/input</code> duas fotos suas (rosto nítido de frente; e a roupa e o cenário) e os pedaços de voz para <code>ComfyUI/input/voz</code>.</li>
<li>Abra o fluxo do avatar, escolha as duas fotos, ligue o pedaço de voz como <b>Audio 1</b> e cole o prompt do arquivo prompt_avatar_modelo.md com a sua descrição e a fala exata.</li>
<li>Gere um clipe de teste. Só quando o rosto estiver certo você gera os restantes.</li>
<li>Monte no CapCut: os clipes, a voz original por cima, cortes de enquadramento a cada frase (mais perto, mais longe) e imagens da sua obra entre os planos.</li></ol>
<div class="dica">Os ângulos de câmera (de cima, do chão, de lado) não saem só do texto: faça primeiro uma foto sua nesse ângulo e use como referência desse clipe.</div>` },
  },
};
