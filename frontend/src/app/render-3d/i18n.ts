// Textos da página do 3D por língua (pt é a original; en/es/fr/nl são traduções para a Europa, 09/12/2026).
export type Lingua = "pt" | "en" | "es" | "fr" | "nl" | "de";
export const LINGUAS: Lingua[] = ["pt", "en", "es", "fr", "nl", "de"];
export const OUTRAS: Exclude<Lingua, "pt">[] = ["en", "es", "fr", "nl", "de"];
export const NOME_LINGUA: Record<Lingua, string> = { pt: "Português", en: "English", es: "Español", fr: "Français", nl: "Nederlands", de: "Deutsch" };
export const HTML_LANG: Record<Lingua, string> = { pt: "pt-PT", en: "en", es: "es", fr: "fr", nl: "nl", de: "de" };
export const caminho = (l: Lingua) => (l === "pt" ? "/render-3d" : `/render-3d/${l}`);

type Pac = { nome: string; prazo: string; inclui: string[] };
export type Textos = {
  meta: { title: string; description: string; ogTitle: string; ogDesc: string };
  pill: string; h1a: string; h1b: string; lead: string; verPacotes: string; experimentar: string; heroAlt: string;
  exKicker: string; exTitulo: string; exAlts: string[];
  pacKicker: string; pacTitulo: string;
  passosKicker: string; passosTitulo: string; passos: [string, string][];
  faqKicker: string; faqTitulo: string; faq: [string, string][];
  rodape: string; whats: string; whatsMsg: string; duvida: string;
  pacotes: Record<"fachada" | "completa" | "imersivo", Pac>;
  maisPedido: string; entrega: string; quero: string; aAbrir: string; nota: string; notaFx: string;
  erroPag: string; semLigacao: string;
  enviar: {
    title: string; kicker: string; h2: string; lead: string; semPag: string; recebido: string; recebidoTxt: string;
    pdf: string; estilo: string; estiloPh: string; notas: string; notasPh: string; publicar: string;
    erroPdf: string; erro25: string; erroEnvio: string; aEnviar: string; botao: string;
  };
  email: { assunto: string; ola: string; corpo: (pacote: string, prazo: string) => string; falta: string };
};

const PT: Textos = {
  meta: {
    title: "A tua casa em 3D antes de construir: imagens e visita 360° a partir do teu projeto",
    description: "Envias o projeto aprovado em PDF e recebes a casa em 3D: fachadas, interiores mobilados e uma visita 360° para andares lá dentro no telemóvel.",
    ogTitle: "A tua casa em 3D antes de construir",
    ogDesc: "Fachadas, interiores mobilados e visita 360° a partir do teu projeto.",
  },
  pill: "Imagens 3D e visita 360° · a partir do teu projeto",
  h1a: "Vê a tua casa pronta", h1b: "antes de a construir.",
  lead: "Envias o projeto aprovado em PDF. Entregamos a casa em 3D: fachadas, interiores mobilados e uma visita para andares lá dentro, no telemóvel.",
  verPacotes: "Ver os pacotes", experimentar: "Experimentar uma visita 360°", heroAlt: "Moradia em 3D à noite, com as luzes acesas",
  exKicker: "Feito por nós", exTitulo: "Exemplos de casas em 3D",
  exAlts: ["Fachada de moradia em 3D, de dia", "Sala mobilada em 3D com vidro para o pátio", "Pátio com piscina ao fim da tarde, em 3D", "Suíte mobilada em 3D", "Cozinha com ilha em 3D", "Fachada de moradia em 3D, à noite"],
  pacKicker: "Pacotes", pacTitulo: "Escolhe o que precisas",
  passosKicker: "Como funciona", passosTitulo: "Do PDF à casa pronta",
  passos: [
    ["Escolhes o pacote", "Três pacotes, com preço fechado e prazo de entrega."],
    ["Envias o projeto", "O PDF do projeto: plantas com medidas, alçados e cortes."],
    ["Aprovas as prévias", "Antes do trabalho final, recebes umas imagens rápidas para confirmar que a casa está certa."],
    ["Recebes a tua casa", "Imagens em alta resolução e, no pacote Imersivo, a visita 360° com link para partilhar."],
  ],
  faqKicker: "Perguntas", faqTitulo: "Antes de comprares",
  faq: [
    ["Serve um esboço feito à mão?", "Só se tiver as medidas. Sem medidas, a casa sairia inventada. Nesse caso fala connosco antes de comprar."],
    ["Posso escolher o estilo e os móveis?", "Sim. Diz-nos o estilo que preferes. Os móveis são produtos reais da Amazon, com link para comprares cada peça, se quiseres."],
    ["E se a casa não ficar como no projeto?", "Cada pacote inclui uma revisão. Se precisares de mais, dizemos-te o custo antes de começar."],
    ["Publicam a minha casa?", "Não, sem a tua autorização por escrito."],
    ["Porque é mais barato do que um estúdio?", "Usamos programas próprios e inteligência artificial para montar e mobilar a casa. O tempo que poupamos vai para o preço."],
  ],
  rodape: "OBRASNET · construção em aço leve desde 2016", whats: "Falar no WhatsApp", whatsMsg: "Olá! Tenho uma dúvida sobre o 3D da minha casa.", duvida: "Tens dúvidas antes de pagar? Fala connosco no WhatsApp",
  pacotes: {
    fachada: { nome: "Fachada", prazo: "5 dias úteis", inclui: ["Maquete 3D da casa a partir do teu projeto", "4 imagens exteriores: dia, noite, vista aérea e da rua", "1 revisão"] },
    completa: { nome: "Casa completa", prazo: "7 dias úteis", inclui: ["Tudo o do pacote Fachada", "Interiores mobilados e decorados, divisão a divisão", "Móveis reais, com link para comprar cada peça", "1 revisão"] },
    imersivo: { nome: "Imersivo", prazo: "10 dias úteis", inclui: ["Tudo o da Casa completa", "Visita 360° para andares dentro da casa no telemóvel", "Percursos a andar entre as divisões", "Vídeo aéreo da casa", "Página própria para partilhar com a família ou o banco"] },
  },
  maisPedido: "O mais pedido", entrega: "Entrega em", quero: "Quero este pacote", aAbrir: "A abrir o pagamento…",
  nota: "Preços com IVA incluído. Pagas com cartão, MB WAY ou Multibanco. Depois de pagar, envias o PDF do projeto.",
  notaFx: "Pagas com cartão. Depois de pagar, envias o PDF do projeto.",
  erroPag: "Não foi possível abrir o pagamento.", semLigacao: "Sem ligação. Tenta de novo.",
  enviar: {
    title: "Envia o teu projeto — casa em 3D", kicker: "Pagamento recebido", h2: "Agora envia-nos o teu projeto",
    lead: "Junta o PDF do projeto aprovado: plantas com medidas, alçados e cortes. Se forem vários ficheiros, podes juntá-los todos.",
    semPag: "Não encontrámos o pagamento. Se já pagaste, fala connosco no WhatsApp: +351 930 423 456.",
    recebido: "Recebido!", recebidoTxt: "Enviámos-te um email de confirmação. Antes do trabalho final recebes umas prévias para confirmares que a casa está certa.",
    pdf: "Projeto em PDF", estilo: "Estilo que preferes (opcional)", estiloPh: "Ex.: moderno, madeira clara, cozinha preta…",
    notas: "Alguma nota para nós (opcional)", notasPh: "Ex.: a piscina ainda não está no projeto, quero ver a casa à noite…",
    publicar: "Autorizo a OBRASNET a mostrar as imagens da minha casa no Instagram e no site.",
    erroPdf: "Junta pelo menos um PDF do projeto.", erro25: "Os ficheiros passam de 25 MB. Envia só as plantas, alçados e cortes.",
    erroEnvio: "Não foi possível enviar. Tenta de novo.", aEnviar: "A enviar…", botao: "Enviar projeto",
  },
  email: {
    assunto: "Recebemos o teu projeto — a tua casa em 3D", ola: "Olá",
    corpo: (p, z) => `Recebemos o pagamento e o projeto para o pacote <b>${p}</b>. Antes do trabalho final enviamos-te umas prévias para confirmares que a casa está certa. A entrega é em ${z}.`,
    falta: "Se faltar alguma informação no projeto, falamos contigo antes de começar.",
  },
};

const EN: Textos = {
  meta: {
    title: "See your house in 3D before you build it: renders and a 360° tour from your plans",
    description: "Send your approved plans as a PDF and get your house in 3D: exteriors, furnished interiors and a 360° tour you can walk through on your phone.",
    ogTitle: "See your house in 3D before you build it",
    ogDesc: "Exteriors, furnished interiors and a 360° tour from your plans.",
  },
  pill: "3D renders and 360° tour · from your plans",
  h1a: "See your finished house", h1b: "before you build it.",
  lead: "Send us your approved plans as a PDF. We deliver your house in 3D: exteriors, furnished interiors and a tour you can walk through on your phone.",
  verPacotes: "See the packages", experimentar: "Try a 360° tour", heroAlt: "3D house at night with the lights on",
  exKicker: "Made by us", exTitulo: "Examples of houses in 3D",
  exAlts: ["3D house exterior by day", "Furnished 3D living room with glass doors to the patio", "Patio with pool at sunset, in 3D", "Furnished master bedroom in 3D", "Kitchen with island in 3D", "3D house exterior at night"],
  pacKicker: "Packages", pacTitulo: "Choose what you need",
  passosKicker: "How it works", passosTitulo: "From PDF to finished house",
  passos: [
    ["Choose a package", "Three packages, each with a fixed price and delivery time."],
    ["Send your plans", "The PDF of your project: floor plans with dimensions, elevations and sections."],
    ["Approve the previews", "Before the final work, you get a few quick images to confirm the house is right."],
    ["Receive your house", "High-resolution images and, in the Immersive package, the 360° tour with a link to share."],
  ],
  faqKicker: "Questions", faqTitulo: "Before you buy",
  faq: [
    ["Can I send a hand-drawn sketch?", "Only if it has dimensions. Without them, the house would be guesswork. In that case, talk to us before you buy."],
    ["Can I choose the style and the furniture?", "Yes. Tell us the style you like. The furniture is real products from Amazon, with a link to buy each piece if you want."],
    ["What if the house doesn't match my plans?", "Every package includes one revision. If you need more, we tell you the cost before we start."],
    ["Will you publish my house?", "No, not without your written permission."],
    ["Why is it cheaper than a studio?", "We use our own software and artificial intelligence to build and furnish the house. The time we save goes into the price."],
  ],
  rodape: "OBRASNET · light steel construction since 2016", whats: "Chat on WhatsApp", whatsMsg: "Hi! I have a question about a 3D of my house.", duvida: "Questions before you pay? Chat with us on WhatsApp",
  pacotes: {
    fachada: { nome: "Exterior", prazo: "5 working days", inclui: ["3D model of your house from your plans", "4 exterior images: day, night, aerial and street view", "1 revision"] },
    completa: { nome: "Full house", prazo: "7 working days", inclui: ["Everything in Exterior", "Furnished and decorated interiors, room by room", "Real furniture, with a link to buy each piece", "1 revision"] },
    imersivo: { nome: "Immersive", prazo: "10 working days", inclui: ["Everything in Full house", "360° tour to walk through the house on your phone", "Walkthroughs between the rooms", "Aerial video of the house", "Its own page to share with family or the bank"] },
  },
  maisPedido: "Most popular", entrega: "Delivery in", quero: "I want this package", aAbrir: "Opening payment…",
  nota: "Prices in euros, VAT included. Pay by card. After paying, you send us the PDF of your plans.",
  notaFx: "Pay by card. After paying, you send us the PDF of your plans.",
  erroPag: "We couldn't open the payment page.", semLigacao: "No connection. Please try again.",
  enviar: {
    title: "Send your plans — house in 3D", kicker: "Payment received", h2: "Now send us your plans",
    lead: "Attach the PDF of your approved project: floor plans with dimensions, elevations and sections. If there are several files, you can attach them all.",
    semPag: "We couldn't find your payment. If you have already paid, message us on WhatsApp: +351 930 423 456.",
    recebido: "Received!", recebidoTxt: "We have sent you a confirmation email. Before the final work you will get a few previews to confirm the house is right.",
    pdf: "Project PDF", estilo: "Style you prefer (optional)", estiloPh: "E.g. modern, light wood, black kitchen…",
    notas: "Any notes for us (optional)", notasPh: "E.g. the pool isn't in the plans yet, I want to see the house at night…",
    publicar: "I allow OBRASNET to show the images of my house on Instagram and on its website.",
    erroPdf: "Attach at least one PDF of your plans.", erro25: "The files are over 25 MB. Send only the floor plans, elevations and sections.",
    erroEnvio: "We couldn't send it. Please try again.", aEnviar: "Sending…", botao: "Send plans",
  },
  email: {
    assunto: "We received your plans — your house in 3D", ola: "Hello",
    corpo: (p, z) => `We have received your payment and your plans for the <b>${p}</b> package. Before the final work we will send you a few previews to confirm the house is right. Delivery is in ${z}.`,
    falta: "If anything is missing from the plans, we will contact you before we start.",
  },
};

const ES: Textos = {
  meta: {
    title: "Tu casa en 3D antes de construirla: imágenes y visita 360° a partir de tu proyecto",
    description: "Envías el proyecto aprobado en PDF y recibes la casa en 3D: fachadas, interiores amueblados y una visita 360° para recorrerla en el móvil.",
    ogTitle: "Tu casa en 3D antes de construirla",
    ogDesc: "Fachadas, interiores amueblados y visita 360° a partir de tu proyecto.",
  },
  pill: "Imágenes 3D y visita 360° · a partir de tu proyecto",
  h1a: "Mira tu casa terminada", h1b: "antes de construirla.",
  lead: "Envías el proyecto aprobado en PDF. Te entregamos la casa en 3D: fachadas, interiores amueblados y una visita para recorrerla por dentro en el móvil.",
  verPacotes: "Ver los paquetes", experimentar: "Probar una visita 360°", heroAlt: "Vivienda en 3D de noche, con las luces encendidas",
  exKicker: "Hecho por nosotros", exTitulo: "Ejemplos de casas en 3D",
  exAlts: ["Fachada de vivienda en 3D, de día", "Salón amueblado en 3D con cristalera al patio", "Patio con piscina al atardecer, en 3D", "Dormitorio principal amueblado en 3D", "Cocina con isla en 3D", "Fachada de vivienda en 3D, de noche"],
  pacKicker: "Paquetes", pacTitulo: "Elige lo que necesitas",
  passosKicker: "Cómo funciona", passosTitulo: "Del PDF a la casa terminada",
  passos: [
    ["Eliges el paquete", "Tres paquetes, con precio cerrado y plazo de entrega."],
    ["Envías el proyecto", "El PDF del proyecto: plantas con medidas, alzados y secciones."],
    ["Apruebas las vistas previas", "Antes del trabajo final, recibes unas imágenes rápidas para confirmar que la casa está bien."],
    ["Recibes tu casa", "Imágenes en alta resolución y, en el paquete Inmersivo, la visita 360° con enlace para compartir."],
  ],
  faqKicker: "Preguntas", faqTitulo: "Antes de comprar",
  faq: [
    ["¿Sirve un boceto a mano?", "Solo si tiene las medidas. Sin medidas, la casa saldría inventada. En ese caso, habla con nosotros antes de comprar."],
    ["¿Puedo elegir el estilo y los muebles?", "Sí. Dinos el estilo que prefieres. Los muebles son productos reales de Amazon, con enlace para comprar cada pieza si quieres."],
    ["¿Y si la casa no queda como en el proyecto?", "Cada paquete incluye una revisión. Si necesitas más, te decimos el coste antes de empezar."],
    ["¿Publicáis mi casa?", "No, sin tu autorización por escrito."],
    ["¿Por qué es más barato que un estudio?", "Usamos programas propios e inteligencia artificial para montar y amueblar la casa. El tiempo que ahorramos va al precio."],
  ],
  rodape: "OBRASNET · construcción en acero ligero desde 2016", whats: "Hablar por WhatsApp", whatsMsg: "¡Hola! Tengo una duda sobre el 3D de mi casa.", duvida: "¿Dudas antes de pagar? Escríbenos por WhatsApp",
  pacotes: {
    fachada: { nome: "Fachada", prazo: "5 días laborables", inclui: ["Maqueta 3D de la casa a partir de tu proyecto", "4 imágenes exteriores: día, noche, vista aérea y desde la calle", "1 revisión"] },
    completa: { nome: "Casa completa", prazo: "7 días laborables", inclui: ["Todo lo del paquete Fachada", "Interiores amueblados y decorados, estancia por estancia", "Muebles reales, con enlace para comprar cada pieza", "1 revisión"] },
    imersivo: { nome: "Inmersivo", prazo: "10 días laborables", inclui: ["Todo lo de Casa completa", "Visita 360° para recorrer la casa en el móvil", "Recorridos entre las estancias", "Vídeo aéreo de la casa", "Página propia para compartir con la familia o el banco"] },
  },
  maisPedido: "El más pedido", entrega: "Entrega en", quero: "Quiero este paquete", aAbrir: "Abriendo el pago…",
  nota: "Precios en euros, IVA incluido. Pagas con tarjeta. Después de pagar, nos envías el PDF del proyecto.",
  notaFx: "Pagas con tarjeta. Después de pagar, nos envías el PDF del proyecto.",
  erroPag: "No se pudo abrir el pago.", semLigacao: "Sin conexión. Inténtalo de nuevo.",
  enviar: {
    title: "Envía tu proyecto — casa en 3D", kicker: "Pago recibido", h2: "Ahora envíanos tu proyecto",
    lead: "Adjunta el PDF del proyecto aprobado: plantas con medidas, alzados y secciones. Si son varios archivos, puedes adjuntarlos todos.",
    semPag: "No encontramos el pago. Si ya has pagado, escríbenos por WhatsApp: +351 930 423 456.",
    recebido: "¡Recibido!", recebidoTxt: "Te hemos enviado un email de confirmación. Antes del trabajo final recibirás unas vistas previas para confirmar que la casa está bien.",
    pdf: "Proyecto en PDF", estilo: "Estilo que prefieres (opcional)", estiloPh: "Ej.: moderno, madera clara, cocina negra…",
    notas: "Alguna nota para nosotros (opcional)", notasPh: "Ej.: la piscina aún no está en el proyecto, quiero ver la casa de noche…",
    publicar: "Autorizo a OBRASNET a mostrar las imágenes de mi casa en Instagram y en su web.",
    erroPdf: "Adjunta al menos un PDF del proyecto.", erro25: "Los archivos superan los 25 MB. Envía solo las plantas, alzados y secciones.",
    erroEnvio: "No se pudo enviar. Inténtalo de nuevo.", aEnviar: "Enviando…", botao: "Enviar proyecto",
  },
  email: {
    assunto: "Hemos recibido tu proyecto — tu casa en 3D", ola: "Hola",
    corpo: (p, z) => `Hemos recibido el pago y el proyecto para el paquete <b>${p}</b>. Antes del trabajo final te enviaremos unas vistas previas para que confirmes que la casa está bien. La entrega es en ${z}.`,
    falta: "Si falta alguna información en el proyecto, hablaremos contigo antes de empezar.",
  },
};

const FR: Textos = {
  meta: {
    title: "Votre maison en 3D avant de la construire : images et visite 360° à partir de vos plans",
    description: "Envoyez vos plans approuvés en PDF et recevez votre maison en 3D : façades, intérieurs meublés et une visite 360° à parcourir sur votre téléphone.",
    ogTitle: "Votre maison en 3D avant de la construire",
    ogDesc: "Façades, intérieurs meublés et visite 360° à partir de vos plans.",
  },
  pill: "Images 3D et visite 360° · à partir de vos plans",
  h1a: "Voyez votre maison terminée", h1b: "avant de la construire.",
  lead: "Envoyez-nous vos plans approuvés en PDF. Nous livrons votre maison en 3D : façades, intérieurs meublés et une visite à parcourir sur votre téléphone.",
  verPacotes: "Voir les formules", experimentar: "Essayer une visite 360°", heroAlt: "Maison en 3D la nuit, lumières allumées",
  exKicker: "Réalisé par nous", exTitulo: "Exemples de maisons en 3D",
  exAlts: ["Façade de maison en 3D, de jour", "Salon meublé en 3D avec baie vitrée sur le patio", "Patio avec piscine au coucher du soleil, en 3D", "Suite parentale meublée en 3D", "Cuisine avec îlot en 3D", "Façade de maison en 3D, de nuit"],
  pacKicker: "Formules", pacTitulo: "Choisissez ce dont vous avez besoin",
  passosKicker: "Comment ça marche", passosTitulo: "Du PDF à la maison terminée",
  passos: [
    ["Vous choisissez la formule", "Trois formules, avec un prix fixe et un délai de livraison."],
    ["Vous envoyez vos plans", "Le PDF du projet : plans cotés, façades et coupes."],
    ["Vous validez les aperçus", "Avant le travail final, vous recevez quelques images rapides pour confirmer que la maison est juste."],
    ["Vous recevez votre maison", "Des images en haute résolution et, dans la formule Immersive, la visite 360° avec un lien à partager."],
  ],
  faqKicker: "Questions", faqTitulo: "Avant d'acheter",
  faq: [
    ["Un croquis fait à la main suffit-il ?", "Seulement s'il est coté. Sans les mesures, la maison serait inventée. Dans ce cas, parlez-nous avant d'acheter."],
    ["Puis-je choisir le style et les meubles ?", "Oui. Dites-nous le style que vous aimez. Les meubles sont de vrais produits Amazon, avec un lien pour acheter chaque pièce si vous le souhaitez."],
    ["Et si la maison ne correspond pas aux plans ?", "Chaque formule comprend une révision. S'il en faut plus, nous vous donnons le prix avant de commencer."],
    ["Publiez-vous ma maison ?", "Non, pas sans votre autorisation écrite."],
    ["Pourquoi est-ce moins cher qu'un studio ?", "Nous utilisons nos propres logiciels et l'intelligence artificielle pour construire et meubler la maison. Le temps gagné se retrouve dans le prix."],
  ],
  rodape: "OBRASNET · construction en acier léger depuis 2016", whats: "Écrire sur WhatsApp", whatsMsg: "Bonjour ! J'ai une question sur la 3D de ma maison.", duvida: "Une question avant de payer ? Écrivez-nous sur WhatsApp",
  pacotes: {
    fachada: { nome: "Façade", prazo: "5 jours ouvrés", inclui: ["Maquette 3D de la maison à partir de vos plans", "4 images extérieures : jour, nuit, vue aérienne et depuis la rue", "1 révision"] },
    completa: { nome: "Maison complète", prazo: "7 jours ouvrés", inclui: ["Tout le contenu de la formule Façade", "Intérieurs meublés et décorés, pièce par pièce", "Meubles réels, avec un lien pour acheter chaque pièce", "1 révision"] },
    imersivo: { nome: "Immersive", prazo: "10 jours ouvrés", inclui: ["Tout le contenu de Maison complète", "Visite 360° pour parcourir la maison sur votre téléphone", "Parcours entre les pièces", "Vidéo aérienne de la maison", "Page dédiée à partager avec la famille ou la banque"] },
  },
  maisPedido: "La plus demandée", entrega: "Livraison en", quero: "Je veux cette formule", aAbrir: "Ouverture du paiement…",
  nota: "Prix en euros, TVA comprise. Paiement par carte. Après le paiement, vous nous envoyez le PDF de vos plans.",
  notaFx: "Paiement par carte. Après le paiement, vous nous envoyez le PDF de vos plans.",
  erroPag: "Impossible d'ouvrir le paiement.", semLigacao: "Pas de connexion. Réessayez.",
  enviar: {
    title: "Envoyez vos plans — maison en 3D", kicker: "Paiement reçu", h2: "Envoyez-nous maintenant vos plans",
    lead: "Joignez le PDF du projet approuvé : plans cotés, façades et coupes. S'il y a plusieurs fichiers, vous pouvez tous les joindre.",
    semPag: "Nous n'avons pas trouvé le paiement. Si vous avez déjà payé, écrivez-nous sur WhatsApp : +351 930 423 456.",
    recebido: "Bien reçu !", recebidoTxt: "Nous vous avons envoyé un email de confirmation. Avant le travail final, vous recevrez quelques aperçus pour confirmer que la maison est juste.",
    pdf: "Projet en PDF", estilo: "Style préféré (facultatif)", estiloPh: "Ex. : moderne, bois clair, cuisine noire…",
    notas: "Une remarque pour nous (facultatif)", notasPh: "Ex. : la piscine n'est pas encore sur les plans, je veux voir la maison de nuit…",
    publicar: "J'autorise OBRASNET à montrer les images de ma maison sur Instagram et sur son site.",
    erroPdf: "Joignez au moins un PDF du projet.", erro25: "Les fichiers dépassent 25 Mo. Envoyez seulement les plans, façades et coupes.",
    erroEnvio: "L'envoi a échoué. Réessayez.", aEnviar: "Envoi…", botao: "Envoyer les plans",
  },
  email: {
    assunto: "Nous avons reçu vos plans — votre maison en 3D", ola: "Bonjour",
    corpo: (p, z) => `Nous avons reçu votre paiement et vos plans pour la formule <b>${p}</b>. Avant le travail final, nous vous enverrons quelques aperçus pour confirmer que la maison est juste. La livraison se fait en ${z}.`,
    falta: "S'il manque une information dans les plans, nous vous contacterons avant de commencer.",
  },
};

const NL: Textos = {
  meta: {
    title: "Je huis in 3D voordat je bouwt: beelden en een 360°-rondleiding op basis van je plannen",
    description: "Stuur je goedgekeurde plannen als pdf en ontvang je huis in 3D: gevels, ingerichte interieurs en een 360°-rondleiding op je telefoon.",
    ogTitle: "Je huis in 3D voordat je bouwt",
    ogDesc: "Gevels, ingerichte interieurs en een 360°-rondleiding op basis van je plannen.",
  },
  pill: "3D-beelden en 360°-rondleiding · op basis van je plannen",
  h1a: "Zie je huis kant-en-klaar", h1b: "voordat je het bouwt.",
  lead: "Stuur ons je goedgekeurde plannen als pdf. Wij leveren je huis in 3D: gevels, ingerichte interieurs en een rondleiding die je op je telefoon doorloopt.",
  verPacotes: "Bekijk de pakketten", experimentar: "Probeer een 360°-rondleiding", heroAlt: "Woning in 3D 's avonds, met de lichten aan",
  exKicker: "Door ons gemaakt", exTitulo: "Voorbeelden van huizen in 3D",
  exAlts: ["Gevel van een woning in 3D, overdag", "Ingerichte woonkamer in 3D met glazen pui naar de patio", "Patio met zwembad bij zonsondergang, in 3D", "Ingerichte ouderslaapkamer in 3D", "Keuken met kookeiland in 3D", "Gevel van een woning in 3D, 's avonds"],
  pacKicker: "Pakketten", pacTitulo: "Kies wat je nodig hebt",
  passosKicker: "Hoe het werkt", passosTitulo: "Van pdf tot afgewerkt huis",
  passos: [
    ["Je kiest een pakket", "Drie pakketten, met een vaste prijs en levertijd."],
    ["Je stuurt je plannen", "De pdf van je project: plattegronden met maten, gevelaanzichten en doorsneden."],
    ["Je keurt de voorbeelden goed", "Vóór het eindwerk krijg je een paar snelle beelden om te bevestigen dat het huis klopt."],
    ["Je ontvangt je huis", "Beelden in hoge resolutie en, in het pakket Immersief, de 360°-rondleiding met een link om te delen."],
  ],
  faqKicker: "Vragen", faqTitulo: "Voordat je koopt",
  faq: [
    ["Is een schets met de hand genoeg?", "Alleen als de maten erop staan. Zonder maten zou het huis verzonnen zijn. Neem in dat geval eerst contact met ons op."],
    ["Kan ik de stijl en de meubels kiezen?", "Ja. Vertel ons welke stijl je mooi vindt. De meubels zijn echte producten van Amazon, met een link om elk stuk te kopen als je wilt."],
    ["En als het huis niet overeenkomt met de plannen?", "Elk pakket bevat één revisie. Heb je meer nodig, dan zeggen we je vooraf wat het kost."],
    ["Publiceren jullie mijn huis?", "Nee, niet zonder je schriftelijke toestemming."],
    ["Waarom is het goedkoper dan een studio?", "We gebruiken eigen software en kunstmatige intelligentie om het huis te bouwen en in te richten. De tijd die we besparen, zit in de prijs."],
  ],
  rodape: "OBRASNET · lichte staalbouw sinds 2016", whats: "Chat via WhatsApp", whatsMsg: "Hallo! Ik heb een vraag over de 3D van mijn huis.", duvida: "Vragen voor je betaalt? Chat met ons via WhatsApp",
  pacotes: {
    fachada: { nome: "Gevel", prazo: "5 werkdagen", inclui: ["3D-model van het huis op basis van je plannen", "4 buitenbeelden: dag, nacht, luchtfoto en vanaf de straat", "1 revisie"] },
    completa: { nome: "Volledig huis", prazo: "7 werkdagen", inclui: ["Alles uit het pakket Gevel", "Ingerichte en gedecoreerde interieurs, kamer per kamer", "Echte meubels, met een link om elk stuk te kopen", "1 revisie"] },
    imersivo: { nome: "Immersief", prazo: "10 werkdagen", inclui: ["Alles uit Volledig huis", "360°-rondleiding om op je telefoon door het huis te lopen", "Wandelingen tussen de kamers", "Luchtvideo van het huis", "Eigen pagina om te delen met familie of de bank"] },
  },
  maisPedido: "Meest gekozen", entrega: "Levering in", quero: "Ik wil dit pakket", aAbrir: "Betaling openen…",
  nota: "Prijzen in euro, inclusief btw. Betalen met kaart. Na de betaling stuur je ons de pdf van je plannen.",
  notaFx: "Betalen met kaart. Na de betaling stuur je ons de pdf van je plannen.",
  erroPag: "De betaling kon niet worden geopend.", semLigacao: "Geen verbinding. Probeer het opnieuw.",
  enviar: {
    title: "Stuur je plannen — huis in 3D", kicker: "Betaling ontvangen", h2: "Stuur ons nu je plannen",
    lead: "Voeg de pdf van het goedgekeurde project toe: plattegronden met maten, gevelaanzichten en doorsneden. Zijn het meerdere bestanden, voeg ze dan allemaal toe.",
    semPag: "We hebben je betaling niet gevonden. Heb je al betaald, stuur ons dan een bericht via WhatsApp: +351 930 423 456.",
    recebido: "Ontvangen!", recebidoTxt: "We hebben je een bevestigingsmail gestuurd. Vóór het eindwerk krijg je een paar voorbeelden om te bevestigen dat het huis klopt.",
    pdf: "Project als pdf", estilo: "Gewenste stijl (optioneel)", estiloPh: "Bijv. modern, licht hout, zwarte keuken…",
    notas: "Opmerking voor ons (optioneel)", notasPh: "Bijv. het zwembad staat nog niet op de plannen, ik wil het huis 's avonds zien…",
    publicar: "Ik geef OBRASNET toestemming om de beelden van mijn huis op Instagram en op de website te tonen.",
    erroPdf: "Voeg minstens één pdf van het project toe.", erro25: "De bestanden zijn groter dan 25 MB. Stuur alleen plattegronden, gevelaanzichten en doorsneden.",
    erroEnvio: "Versturen is mislukt. Probeer het opnieuw.", aEnviar: "Versturen…", botao: "Plannen versturen",
  },
  email: {
    assunto: "We hebben je plannen ontvangen — je huis in 3D", ola: "Hallo",
    corpo: (p, z) => `We hebben je betaling en je plannen voor het pakket <b>${p}</b> ontvangen. Vóór het eindwerk sturen we je een paar voorbeelden om te bevestigen dat het huis klopt. De levering is binnen ${z}.`,
    falta: "Als er informatie in de plannen ontbreekt, nemen we contact met je op voordat we beginnen.",
  },
};

const DE: Textos = {
  meta: {
    title: "Dein Haus in 3D, bevor du baust: Bilder und 360°-Rundgang aus deinen Plänen",
    description: "Schick uns deine genehmigten Pläne als PDF und erhalte dein Haus in 3D: Fassaden, möblierte Innenräume und einen 360°-Rundgang auf dem Handy.",
    ogTitle: "Dein Haus in 3D, bevor du baust",
    ogDesc: "Fassaden, möblierte Innenräume und 360°-Rundgang aus deinen Plänen.",
  },
  pill: "3D-Bilder und 360°-Rundgang · aus deinen Plänen",
  h1a: "Sieh dein fertiges Haus,", h1b: "bevor du es baust.",
  lead: "Schick uns deine genehmigten Pläne als PDF. Wir liefern dein Haus in 3D: Fassaden, möblierte Innenräume und einen Rundgang, den du auf dem Handy abläufst.",
  verPacotes: "Pakete ansehen", experimentar: "360°-Rundgang ausprobieren", heroAlt: "Haus in 3D bei Nacht, mit eingeschaltetem Licht",
  exKicker: "Von uns gemacht", exTitulo: "Beispiele für Häuser in 3D",
  exAlts: ["Hausfassade in 3D bei Tag", "Möbliertes Wohnzimmer in 3D mit Glasfront zur Terrasse", "Terrasse mit Pool bei Sonnenuntergang, in 3D", "Möbliertes Schlafzimmer in 3D", "Küche mit Kochinsel in 3D", "Hausfassade in 3D bei Nacht"],
  pacKicker: "Pakete", pacTitulo: "Wähle, was du brauchst",
  passosKicker: "So funktioniert es", passosTitulo: "Vom PDF zum fertigen Haus",
  passos: [
    ["Du wählst ein Paket", "Drei Pakete mit Festpreis und Lieferzeit."],
    ["Du schickst deine Pläne", "Das PDF deines Projekts: Grundrisse mit Maßen, Ansichten und Schnitte."],
    ["Du gibst die Vorschau frei", "Vor der Endfassung bekommst du ein paar schnelle Bilder, um zu prüfen, ob das Haus stimmt."],
    ["Du bekommst dein Haus", "Bilder in hoher Auflösung und im Paket Immersiv den 360°-Rundgang mit Link zum Teilen."],
  ],
  faqKicker: "Fragen", faqTitulo: "Bevor du kaufst",
  faq: [
    ["Reicht eine Handskizze?", "Nur wenn die Maße eingetragen sind. Ohne Maße wäre das Haus erfunden. Sprich in dem Fall vor dem Kauf mit uns."],
    ["Kann ich Stil und Möbel wählen?", "Ja. Sag uns, welcher Stil dir gefällt. Die Möbel sind echte Produkte von Amazon, mit Link, falls du ein Stück kaufen willst."],
    ["Und wenn das Haus nicht den Plänen entspricht?", "Jedes Paket enthält eine Überarbeitung. Brauchst du mehr, nennen wir dir vorher den Preis."],
    ["Veröffentlicht ihr mein Haus?", "Nein, nicht ohne deine schriftliche Erlaubnis."],
    ["Warum ist es günstiger als ein Studio?", "Wir nutzen eigene Software und künstliche Intelligenz, um das Haus zu bauen und einzurichten. Die gesparte Zeit steckt im Preis."],
  ],
  rodape: "OBRASNET · Leichtstahlbau seit 2016", whats: "Per WhatsApp schreiben", whatsMsg: "Hallo! Ich habe eine Frage zum 3D meines Hauses.", duvida: "Fragen vor dem Bezahlen? Schreiben Sie uns per WhatsApp",
  pacotes: {
    fachada: { nome: "Fassade", prazo: "5 Werktagen", inclui: ["3D-Modell des Hauses aus deinen Plänen", "4 Außenbilder: Tag, Nacht, Luftbild und Straßenansicht", "1 Überarbeitung"] },
    completa: { nome: "Ganzes Haus", prazo: "7 Werktagen", inclui: ["Alles aus dem Paket Fassade", "Möblierte und dekorierte Innenräume, Raum für Raum", "Echte Möbel, mit Link zum Kauf jedes Stücks", "1 Überarbeitung"] },
    imersivo: { nome: "Immersiv", prazo: "10 Werktagen", inclui: ["Alles aus Ganzes Haus", "360°-Rundgang durch das Haus auf dem Handy", "Wege zwischen den Räumen", "Luftvideo des Hauses", "Eigene Seite zum Teilen mit Familie oder Bank"] },
  },
  maisPedido: "Am beliebtesten", entrega: "Lieferung in", quero: "Dieses Paket will ich", aAbrir: "Zahlung wird geöffnet…",
  nota: "Preise inklusive MwSt. Zahlung mit Karte. Nach der Zahlung schickst du uns das PDF deiner Pläne.",
  notaFx: "Zahlung mit Karte. Nach der Zahlung schickst du uns das PDF deiner Pläne.",
  erroPag: "Die Zahlung konnte nicht geöffnet werden.", semLigacao: "Keine Verbindung. Bitte versuch es noch einmal.",
  enviar: {
    title: "Schick deine Pläne — Haus in 3D", kicker: "Zahlung erhalten", h2: "Schick uns jetzt deine Pläne",
    lead: "Füge das PDF des genehmigten Projekts hinzu: Grundrisse mit Maßen, Ansichten und Schnitte. Bei mehreren Dateien kannst du alle hinzufügen.",
    semPag: "Wir haben deine Zahlung nicht gefunden. Wenn du schon bezahlt hast, schreib uns per WhatsApp: +351 930 423 456.",
    recebido: "Erhalten!", recebidoTxt: "Wir haben dir eine Bestätigung per E-Mail geschickt. Vor der Endfassung bekommst du ein paar Vorschaubilder, um zu prüfen, ob das Haus stimmt.",
    pdf: "Projekt als PDF", estilo: "Bevorzugter Stil (optional)", estiloPh: "Z. B. modern, helles Holz, schwarze Küche…",
    notas: "Hinweis für uns (optional)", notasPh: "Z. B. der Pool ist noch nicht in den Plänen, ich will das Haus bei Nacht sehen…",
    publicar: "Ich erlaube OBRASNET, die Bilder meines Hauses auf Instagram und auf der Website zu zeigen.",
    erroPdf: "Füge mindestens ein PDF des Projekts hinzu.", erro25: "Die Dateien sind größer als 25 MB. Schick nur Grundrisse, Ansichten und Schnitte.",
    erroEnvio: "Senden fehlgeschlagen. Bitte versuch es noch einmal.", aEnviar: "Wird gesendet…", botao: "Pläne senden",
  },
  email: {
    assunto: "Wir haben deine Pläne erhalten — dein Haus in 3D", ola: "Hallo",
    corpo: (p, z) => `Wir haben deine Zahlung und deine Pläne für das Paket <b>${p}</b> erhalten. Vor der Endfassung schicken wir dir ein paar Vorschaubilder, damit du prüfen kannst, ob das Haus stimmt. Die Lieferung erfolgt in ${z}.`,
    falta: "Wenn in den Plänen etwas fehlt, melden wir uns, bevor wir anfangen.",
  },
};

export const TEXTOS: Record<Lingua, Textos> = { pt: PT, en: EN, es: ES, fr: FR, nl: NL, de: DE };
export const lingua = (x?: string | null): Lingua => (LINGUAS.includes(x as Lingua) ? (x as Lingua) : "pt");
