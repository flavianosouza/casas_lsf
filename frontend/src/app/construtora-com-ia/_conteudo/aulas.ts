// Conteúdo das aulas da "Construtora com IA". Só é mostrado na área de alunos, depois de confirmado o pagamento.
// Cada aula: passos curtos + o ficheiro do kit a usar. Sem números inventados.

export type Aula = { id: string; titulo: string; min: number; corpo: string; video?: string };
export type Modulo = { id: string; titulo: string; resumo: string; aulas: Aula[]; completo?: boolean };

export const MODULOS: Modulo[] = [
  {
    id: "m0", titulo: "Começar", resumo: "O que vais montar e as ferramentas de que precisas.",
    aulas: [
      { id: "m0a1", titulo: "O que é uma construtora com IA", min: 2, video: "m0a1.mp4", corpo: `
<p>Uma construtora com IA não é uma construtora sem pessoas. É uma construtora onde as tarefas repetitivas de marketing, atendimento e orçamento são feitas por assistentes de IA, e as pessoas ficam com o que só elas sabem fazer: decidir, visitar a obra, fechar o negócio.</p>
<p>Neste curso montas 5 peças, pela ordem em que dão resultado:</p>
<ol><li><b>Conteúdo que vende</b>: Reels de casas que as pessoas partilham.</li><li><b>Da planta à imagem</b>: mostrar a casa antes de existir.</li><li><b>Atendimento automático</b>: ninguém fica sem resposta.</li><li><b>Orçamento e proposta</b>: mais rápidos e sem esquecer capítulos.</li><li><b>Página de venda e anúncios</b>: transformar visualizações em pedidos.</li></ol>
<p>Tudo o que mostramos é o que fazemos todos os dias na OBRASNET, uma construtora de casas em aço leve na Grande Lisboa, com a conta @obras_net.</p>
<div class="dica"><b>Regra que atravessa o curso:</b> a IA não inventa números. Preços, áreas, prazos e normas vêm de ti ou de uma fonte que possas mostrar. Todos os prompts do kit já trazem esta regra.</div>` },
      { id: "m0a2", titulo: "As ferramentas e o que custam", min: 6, video: "m0a2.mp4", corpo: `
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
      { id: "m1a1", titulo: "O formato que mais funcionou: a casa no terreno", min: 8, video: "m1a1.mp4", corpo: `
<p>Na nossa conta, o formato com mais partilhas foi o "casa no terreno": a planta de uma casa num lote concreto, a casa a aparecer realista, o sol a mostrar para onde viram a sala e os quartos.</p>
<p>Porque funciona: quem tem terreno vê o seu problema resolvido ("cabe uma casa destas no meu lote?") e envia o vídeo ao marido, à mulher ou ao sócio.</p>
<h3>A anatomia</h3>
<ol><li><b>0 a 3 s</b>: a casa já em movimento e uma frase curta no ecrã. Nunca começar com "olá".</li><li><b>Problema</b>: o lote estreito, o vizinho a tapar o sol, a casa a meio do lote que desperdiça espaço.</li><li><b>Solução</b>: a planta, divisão a divisão, com o sol.</li><li><b>Gancho a meio</b>: "parece apertado? espera."</li><li><b>Prova</b>: medidas, imagens realistas, a casa à noite.</li><li><b>Fecho</b>: "Comenta [PALAVRA] e envio-te a planta" + "Envia a quem…".</li></ol>
<div class="dica">Uma imagem nova a cada 3 segundos. Se a imagem fica parada, as pessoas saem.</div>` },
      { id: "m1a2", titulo: "O guião em 5 minutos", min: 7, video: "m1a2.mp4", corpo: `
<ol><li>Abre o ficheiro <b>01 Guião de Reel</b> do kit.</li><li>Preenche os dados da casa: tipologia, lote, o que a casa resolve e a palavra para comentar.</li><li>Cola na IA e pede o guião.</li><li>Lê em voz alta. Se tropeças numa frase, pede: "torna esta frase mais curta".</li><li>Confere todos os números: se a IA escreveu um número que não deste, apaga-o.</li></ol>
<p>Uma fala de 40 a 60 segundos tem cerca de 100 a 150 palavras. Mais do que isso e ficas a falar depressa demais.</p>
<div class="dica">Guarda os guiões que deram resultado numa pasta. Na próxima casa, dá-os à IA como exemplo: "escreve no mesmo estilo deste".</div>` },
      { id: "m1a3", titulo: "Ganchos, texto no ecrã e legenda", min: 6, video: "m1a3.mp4", corpo: `
<p>Usa o ficheiro <b>02 Ganchos e legenda</b>. Pede 10 ganchos e escolhe pelo critério: "a pessoa certa pararia de fazer scroll?"</p>
<ul><li><b>Curiosidade</b>: "Este lote tem só 10 metros de frente."</li><li><b>Número concreto</b>: só números que sejam teus e verdadeiros.</li><li><b>Problema em casa</b>: "O vizinho tapa-te o sol da tarde?"</li></ul>
<p>A legenda trabalha para a pesquisa e para a partilha: as palavras que as pessoas procuram no início, uma pergunta aberta para comentarem e um pedido para enviar a alguém concreto.</p>` },
      { id: "m1a4", titulo: "Gravar ou narrar: a tua cara, a tua voz", min: 7, video: "m1a4.mp4", corpo: `
<p>Tens três caminhos, do mais simples ao mais trabalhoso:</p>
<ol><li><b>Narrar por cima das imagens</b> com o telemóvel. É o mais rápido e funciona muito bem no formato casa no terreno.</li><li><b>Voz gerada com a tua própria voz</b> (ElevenLabs). Gravas uma amostra, a ferramenta lê os teus guiões. Usa só a tua voz, com autorização.</li><li><b>Tu na obra</b>, a falar para a câmara: dá confiança, sobretudo em vídeos de prova.</li></ol>
<p>Monta no CapCut: imagens, voz, legendas automáticas (confere a ortografia), música baixa, e corta seco no fim para o vídeo recomeçar em loop.</p>
<div class="dica">Siglas e números na voz gerada: escreve-os como se leem ("três dê", "pê dê éfe") e ouve antes de publicar.</div>` },
      { id: "m1a5", titulo: "Publicar e medir o que interessa", min: 6, video: "m1a5.mp4", corpo: `
<p>Visualizações não pagam obras. Olha para estes três números em cada Reel:</p>
<ol><li><b>Partilhas</b>: alguém enviou a casa a outra pessoa. É o sinal de que o tema toca.</li><li><b>Comentários com a palavra-chave</b>: pessoas que pediram a planta. São contactos.</li><li><b>Saídas nos 3 primeiros segundos</b>: se muitas pessoas saem logo, o início não prende.</li></ol>
<p>Na nossa experiência, publicar muitos Reels no mesmo dia dividiu o alcance entre eles. Publica pouco e bem, e repete o que teve mais partilhas.</p>` },
    ],
  },
  {
    id: "m2", titulo: "Da planta à imagem", resumo: "Ler a planta com IA e mostrar a casa antes de existir.",
    aulas: [
      { id: "m2a1", titulo: "Ler e conferir uma planta com IA", min: 7, video: "m2a1.mp4", corpo: `
<p>Antes de fazer imagens ou orçamentos, confere a planta. A IA lê a imagem ou o PDF e lista divisões, áreas e dúvidas.</p>
<ol><li>Usa o ficheiro <b>03 Ler e conferir uma planta</b>.</li><li>Anexa a planta em boa resolução (PDF exportado do projeto é o melhor).</li><li>Confere a soma das áreas com a área total. Se não bate, há uma divisão mal lida.</li><li>Pede a lista de dúvidas e leva-a ao arquiteto ou ao cliente.</li></ol>
<div class="dica">A IA pode ler mal uma cota. Tudo o que for para orçamento ou para o cliente, confirma tu na planta.</div>` },
      { id: "m2a2", titulo: "Imagens realistas, sempre da mesma casa", min: 9, video: "m2a2.mp4", corpo: `
<p>O erro mais comum: cada imagem sai uma casa diferente. A solução é a <b>bíblia visual</b>: um parágrafo que descreve a casa e que se repete em todos os prompts.</p>
<ol><li>Usa o ficheiro <b>04 Imagens realistas</b>: primeiro a bíblia, depois um prompt por plano.</li><li>Gera a fachada de dia. Só quando estiver certa passas às outras.</li><li>Para a mesma fachada à noite, dá a imagem de dia como referência.</li><li>Interiores: diz para onde dá a janela, para a vista bater com a planta.</li></ol>
<p>Diz sempre ao cliente que são imagens ilustrativas do projeto.</p>` },
      { id: "m2a3", titulo: "Mostrar ao cliente: do PDF ao sim", min: 6, video: "m2a3.mp4", corpo: `
<p>As pessoas não leem plantas; imaginam casas. Junta numa só mensagem ou PDF:</p>
<ul><li>A fachada de dia e à noite.</li><li>A sala e a cozinha.</li><li>A planta com as áreas.</li><li>Uma frase sobre o sol: "a sala recebe sol durante a tarde".</li></ul>
<p>Para casas que queres vender em série, uma visita 360° (andar dentro da casa no telemóvel) faz muita diferença. Na OBRASNET fazemo-la como serviço à parte; vês um exemplo na página casaslsf.com/visita-serra.</p>` },
    ],
  },
  {
    id: "m3", titulo: "Atendimento automático", resumo: "Ninguém fica sem resposta, a qualquer hora.",
    aulas: [
      { id: "m3a1", titulo: "Comentário com palavra-chave → mensagem com link", min: 8, video: "m3a1.mp4", corpo: `
<p>É a automação que mais contactos traz: a pessoa comenta "PLANTA" e recebe logo, por mensagem, o link da página da casa.</p>
<ol><li>Cria a página da casa (módulo 5) ou usa um PDF com a planta.</li><li>Numa ferramenta de automação para Instagram (ManyChat ou semelhante), cria a regra: comentário com a palavra → resposta pública curta + mensagem privada.</li><li>Resposta pública: "Enviei-te a planta por mensagem". Não peças em público para seguirem a conta.</li><li>Mensagem privada: <b>um só link, em primeiro lugar</b>. Na nossa experiência, o segundo link da mesma mensagem não ficava clicável.</li><li>Termina com uma pergunta: "Tens terreno? Em que zona?"</li></ol>
<div class="dica">O Instagram só deixa enviar uma mensagem automática por comentário; as seguintes só depois de a pessoa responder.</div>` },
      { id: "m3a2", titulo: "O assistente que qualifica contactos", min: 9, video: "m3a2.mp4", corpo: `
<p>Com o ficheiro <b>05 Assistente de atendimento</b> crias as instruções de um assistente que responde no WhatsApp e no Instagram como a tua melhor comercial.</p>
<ol><li>Preenche a zona onde trabalhas, os links e os valores que o assistente pode dizer.</li><li>Testa tu primeiro: finge ser cliente, faz as perguntas difíceis ("quanto custa o m²?", "fazem no Algarve?").</li><li>Corrige as instruções até as respostas serem as tuas.</li><li>Liga-o ao WhatsApp e ao Instagram com uma ferramenta de automação (ManyChat, ou uma plataforma de chatbots com IA).</li></ol>
<p>Define o momento de passar a conversa a uma pessoa: terreno na zona certa + prazo + forma de pagamento.</p>` },
      { id: "m3a3", titulo: "Dúvidas técnicas e críticas nos comentários", min: 6, video: "m3a3.mp4", corpo: `
<p>Um comentário sem resposta é alcance perdido. Uma resposta genérica é pior. Usa o ficheiro <b>06 Respostas a comentários</b>:</p>
<ul><li>Pergunta técnica → resposta técnica, curta e humana.</li><li>Crítica → agradeces, respondes com um facto, não discutes. Se tiver razão, admites.</li><li>Pedido de preço → nunca em público; convidas a comentar a palavra ou a mandar mensagem.</li></ul>
<p>Dá à IA a lista de factos técnicos que podes afirmar, com fonte. Assim não inventa.</p>` },
      { id: "m3a4", titulo: "Seguimento sem ser chato", min: 5, video: "m3a4.mp4", corpo: `
<p>A maioria dos contactos não responde à primeira. O ficheiro <b>07 Mensagens de seguimento</b> escreve 4 mensagens, uma por semana: útil, prova, objeção, despedida.</p>
<p>Regras: no máximo uma por semana, nada de pressão falsa, e pára quando a pessoa pede para parar.</p>` },
    ],
  },
  {
    id: "m4", titulo: "Orçamento e proposta", resumo: "Mais rápido, sem esquecer capítulos e sem números inventados.",
    aulas: [
      { id: "m4a1", titulo: "Mapa de quantidades com IA", min: 10, video: "m4a1.mp4", corpo: `
<p>A IA mede e conta muito depressa, mas inventa com facilidade. O ficheiro <b>08 Mapa de quantidades</b> obriga cada número a ter origem: projeto, medido, fornecedor, empresa ou critério.</p>
<ol><li>Envia o PDF do projeto.</li><li>Pede primeiro a calibração da escala e a conferência das áreas.</li><li>Depois o mapa, capítulo a capítulo.</li><li>Tudo o que vier marcado como CRITÉRIO é uma pergunta, não um número.</li><li>Junta os teus preços no fim (a tua tabela fica contigo; não a coloques em sítios públicos).</li></ol>
<div class="dica">Erros que vimos em orçamentos reais: pavimento exterior com um terço da área do projeto, escadas e guardas esquecidas, portas contadas a mais. Todos se apanham contando com o projeto ao lado.</div>` },
      { id: "m4a2", titulo: "Conferir orçamentos (os teus e os dos outros)", min: 6, video: "m4a2.mp4", corpo: `
<p>O ficheiro <b>09 Conferir um orçamento</b> põe a IA do lado do cliente: capítulos em falta, linhas sem quantidade, verbas, plafonds sem regra, e as 10 perguntas a fazer.</p>
<p>Usa-o em cada orçamento teu antes de o enviar. E quando um cliente te mostrar o orçamento de outro construtor, é a melhor forma de mostrar, com calma, o que falta lá.</p>` },
      { id: "m4a3", titulo: "A proposta que fecha", min: 7, video: "m4a3.mp4", corpo: `
<p>Uma proposta que fecha responde às dúvidas antes de serem feitas. O ficheiro <b>10 Proposta comercial</b> monta-a nesta ordem: capa com a imagem da casa, resumo numa página (valor com IVA, prazo, pagamentos), mapa, incluído e excluído, pagamentos por fase concluída, provas reais e aceitação.</p>
<p>Passa o texto para um documento com o teu logótipo e exporta em PDF.</p>
<div class="dica">Pagamentos por fase de obra concluída, não por datas: o cliente confia mais e o banco consegue acompanhar.</div>` },
    ],
  },
  {
    id: "m5", titulo: "Página de venda e anúncios", resumo: "Transformar visualizações em pedidos.",
    aulas: [
      { id: "m5a1", titulo: "A página de um modelo de casa", min: 8, video: "m5a1.mp4", corpo: `
<p>Cada casa que mostras num Reel merece uma página: é para lá que a mensagem automática envia as pessoas.</p>
<ol><li>Usa o ficheiro <b>11 Página de venda</b> para o texto.</li><li>Faz a página num construtor de sites sem programação (o que já usas: WordPress, Wix, Hostinger, Carrd…). Se ainda não tens alojamento, usamos a Hostinger: <a href="https://www.hostinger.com/pt/cart?product=hosting%3Ahostinger_premium%3A12&product=hostinger_mail%3Apremium%3A12&product=reach%3A500%3A12&period=12&referral_type=cart_link&REFERRALCODE=085FLAVIA0QB&referral_id=01a25842-63e4-7608-9cca-25a450db0388" target="_blank" rel="noopener">alojamento, email profissional e marketing por email com desconto</a> Se já tens várias páginas e muito tráfego, há a versão maior: <a href="https://www.hostinger.com/pt/cart?product=hosting%3Acloud_professional%3A12&product=hostinger_mail%3Apremium%3A12&product=reach%3A1000%3A12&period=12&referral_type=cart_link&REFERRALCODE=085FLAVIA0QB&referral_id=01a25843-cf87-7c87-98ab-624026668b56" target="_blank" rel="noopener">alojamento cloud com desconto</a>. (Links de indicação: a OBRASNET recebe uma comissão, sem custo extra para ti.)</li><li>Uma página, um objetivo: um botão principal, repetido no fim.</li><li>Coloca as imagens, a planta, o que inclui e as perguntas frequentes.</li><li>Mede: quantas pessoas chegam pela mensagem e quantas clicam no botão.</li></ol>` },
      { id: "m5a2", titulo: "Vários criativos a partir de um só vídeo", min: 8, video: "m5a2.mp4", corpo: `
<p>Nos anúncios, um só vídeo raramente chega. O ficheiro <b>12 Criativos de anúncio</b> transforma um vídeo em 8 criativos: aberturas diferentes, versões curtas e completas.</p>
<ol><li>Corta as versões no CapCut a partir do mesmo vídeo.</li><li>Junta-as num só conjunto de anúncios: o Meta dá mais orçamento aos que funcionam.</li><li>Ao fim de alguns dias, corta os piores e faz variações dos melhores.</li></ol>` },
      { id: "m5a3", titulo: "O número que decide: custo por contacto", min: 6, video: "m5a3.mp4", corpo: `
<p>Antes de aumentar o orçamento, responde a uma pergunta: <b>quanto me custa cada contacto e quantos contactos preciso para fechar uma obra?</b></p>
<p>Exemplo de conta (com números teus): se cada contacto custar X e fechares 1 obra a cada Y contactos, cada obra custa X × Y em anúncios. Compara com a margem da obra. Se compensar, aumenta aos poucos; se não, melhora primeiro o vídeo, a página ou o atendimento.</p>
<div class="dica">Só escala o que já dá resultado. Mais dinheiro num anúncio fraco é só mais dinheiro perdido.</div>` },
    ],
  },
  {
    id: "m6", titulo: "A tua própria máquina", resumo: "Respostas automáticas e avatar sem mensalidades de plataformas (versão Completo).", completo: true,
    aulas: [
      { id: "m6a1", titulo: "Porquê ter a tua própria máquina", min: 5, video: "m6a1.mp4", corpo: `
<p>As ferramentas de respostas automáticas e de avatar cobram todos os meses. Neste módulo montas o mesmo sistema que usamos na OBRASNET: as respostas aos comentários e às mensagens correm no <b>n8n</b>, instalado num servidor teu, e o avatar é gerado numa <b>GPU alugada à hora</b>, só quando precisas.</p>
<table><tr><th>Peça</th><th>Onde corre</th><th>O que pagas</th></tr>
<tr><td>Respostas no Instagram</td><td>n8n numa VPS</td><td>A VPS, por mês (aula 6.2)</td></tr>
<tr><td>Textos com IA (opcional)</td><td>API da IA que escolheres</td><td>Por utilização</td></tr>
<tr><td>Vídeo com o teu avatar</td><td>ComfyUI numa GPU alugada</td><td>Só as horas que usas</td></tr></table>
<div class="dica">Não é "custo zero": pagas o servidor e as horas de GPU. Deixas de pagar mensalidades de plataformas e ficas dono do sistema.</div>
<p>Este módulo é mais técnico. Faz um passo de cada vez e não saltes as verificações no fim de cada aula.</p>` },
      { id: "m6a2", titulo: "Instalar o n8n numa VPS", min: 10, video: "m6a2.mp4", corpo: `
<ol><li>Compra uma VPS. Usamos a Hostinger; o plano <b>KVM 2</b> chega para começar. Com o nosso link tens desconto: <a href="https://www.hostinger.com/pt/cart?product=vps%3Avps_kvm_2&period=1&referral_type=cart_link&REFERRALCODE=085FLAVIA0QB&referral_id=01a2583d-e067-77be-bc71-002e014708ae" target="_blank" rel="noopener">alugar a VPS KVM 2</a>. (É um link de indicação: a OBRASNET recebe uma comissão, sem custo extra para ti.)</li>
<li>Na escolha do sistema, escolhe o modelo com o <b>n8n</b> já instalado (aparece na lista de aplicações da VPS). Se não aparecer, escolhe Ubuntu e instala o n8n com Docker, seguindo a documentação oficial do n8n.</li>
<li>Abre o endereço que o painel te dá e cria a conta de administrador do n8n.</li>
<li>Liga um domínio teu (ex.: n8n.a-tua-empresa.com) com HTTPS. A Meta só aceita webhooks com HTTPS.</li></ol>
<div class="dica"><b>Verificação:</b> abres https://o-teu-n8n/ no telemóvel e vês o ecrã de entrada do n8n com o cadeado do HTTPS.</div>` },
      { id: "m6a3", titulo: "Ligar o Instagram à API oficial da Meta", min: 12, video: "m6a3.mp4", corpo: `
<ol><li>A conta do Instagram tem de ser <b>Profissional</b> (Empresa ou Criador de conteúdo).</li>
<li>Em developers.facebook.com cria uma app do tipo <b>Empresa</b> e adiciona o produto <b>Instagram</b> → "API com início de sessão do Instagram".</li>
<li>Adiciona a tua conta do Instagram e gera o <b>token de acesso</b>. Pede as permissões de comentários e de mensagens (instagram_business_manage_comments e instagram_business_manage_messages).</li>
<li>Guarda o token num sítio seguro. Nunca o coloques num vídeo, numa captura de ecrã nem numa mensagem.</li>
<li>Para responder a comentários de qualquer pessoa, a app tem de estar publicada (modo Live). Segue o que o painel da Meta pedir para as permissões; pode pedir verificação da empresa.</li></ol>
<div class="dica">O token de longa duração dura cerca de 60 dias. Põe um lembrete para o renovar, ou cria no n8n um pequeno fluxo que o renova sozinho.</div>` },
      { id: "m6a4", titulo: "Importar o fluxo de respostas automáticas", min: 3, video: "m6a4.mp4", corpo: `
<ol><li>Descarrega o <b>kit Completo</b> e abre o ficheiro fluxo_n8n_respostas_instagram.json no n8n: Workflows → Import from file.</li>
<li>Cria a credencial <b>Header Auth</b>: Name <code>Authorization</code>, Value <code>Bearer</code> + espaço + o teu token. Escolhe-a nos nós "Resposta pública" e "Mensagem privada".</li>
<li>No nó "Confirmar token", troca <code>muda-este-texto</code> por um texto teu.</li>
<li>No nó "Palavras-chave", escreve as tuas palavras, as respostas públicas e as mensagens privadas (um só link, em primeiro lugar).</li>
<li>Ativa o fluxo. No painel da Meta → Webhooks, cola o endereço de produção do webhook (termina em /webhook/instagram-comentarios), o mesmo texto do passo 3, e subscreve o campo <b>comments</b>.</li></ol>
<div class="dica"><b>Verificação:</b> com outra conta, comenta uma das tuas palavras num post teu. Em segundos tens a resposta pública e a mensagem privada. Se não, abre "Executions" no n8n e vê em que nó parou.</div>` },
      { id: "m6a5", titulo: "Alugar a GPU e instalar o avatar com um comando", min: 12, video: "m6a5.mp4", corpo: `
<ol><li>Aluga uma GPU à hora (usamos a Hostinger, no painel → GPU). Escolhe uma placa com <b>pelo menos 32 GB</b> de memória de vídeo e 64 GB de RAM; com 96 GB (RTX PRO 6000) não há problemas de memória. Vê o preço por hora no painel antes de criar.</li>
<li>Sistema: <b>Ubuntu 24.04</b>. Junta a tua chave SSH ao criar a máquina.</li>
<li>Copia para a máquina o <b>instalar_gpu.sh</b> e o <b>workflow_avatar_minimax_h3_api.json</b> do kit e corre: <code>nohup bash ~/instalar_gpu.sh &gt; ~/install.log 2&gt;&amp;1 &amp;</code></li>
<li>Em cerca de 10 a 60 minutos (depende da velocidade da máquina) o ComfyUI fica pronto com o MiniMax H3.</li>
<li>Para abrir o ComfyUI no teu computador: <code>ssh -p PORTA -L 8188:127.0.0.1:8188 ubuntu@IP</code> e depois http://127.0.0.1:8188 no navegador.</li></ol>
<div class="dica"><b>Apaga a máquina quando acabares.</b> Uma GPU ligada sem trabalho continua a cobrar. Guarda primeiro os vídeos no teu computador.</div>` },
      { id: "m6a6", titulo: "Gerar o vídeo com o teu avatar", min: 12, video: "m6a6.mp4", corpo: `
<ol><li><b>Voz primeiro.</b> Gera a fala com a tua voz clonada (ElevenLabs, só a tua voz e com autorização) e corta-a por frases, em pedaços de 5 a 10 segundos.</li>
<li>Envia para a pasta <code>ComfyUI/input</code> duas fotos tuas (rosto nítido de frente; e a roupa e o cenário) e os pedaços de voz para <code>ComfyUI/input/voz</code>.</li>
<li>Abre o fluxo do avatar, escolhe as duas fotos, liga o pedaço de voz como <b>Audio 1</b> e cola o prompt do ficheiro prompt_avatar_modelo.md com a tua descrição e a fala exata.</li>
<li>Gera um clipe de teste. Só quando o rosto estiver certo geras os restantes.</li>
<li>Monta no CapCut: os clipes, a voz original por cima, cortes de enquadramento a cada frase (mais perto, mais longe) e imagens da tua obra entre os planos.</li></ol>
<div class="dica">Os ângulos de câmara (de cima, do chão, de lado) não saem só do texto: faz primeiro uma foto tua nesse ângulo e usa-a como referência desse clipe.</div>` },
    ],
  },
];

export const TOTAL_AULAS = MODULOS.reduce((a, m) => a + m.aulas.length, 0);
