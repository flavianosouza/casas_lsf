// Lesson texts in English. Same ids as aulas.ts; {{L1}}, {{L2}} are the links of the original lesson, in order.
import type { Traducao } from "./traducoes";

export const EN: Traducao = {
  modulos: {
    m0: { titulo: "Getting started", resumo: "What you'll build and the tools you need." },
    m1: { titulo: "Content that sells", resumo: "House Reels that people save, comment on and send." },
    m2: { titulo: "From floor plan to image", resumo: "Read the plan with AI and show the house before it exists." },
    m3: { titulo: "Automatic replies", resumo: "Nobody is left without an answer, at any hour." },
    m4: { titulo: "Quote and proposal", resumo: "Faster, with no missing chapters and no invented numbers." },
    m5: { titulo: "Sales page and ads", resumo: "Turn views into requests." },
    m6: { titulo: "Your own machine", resumo: "Automatic replies and avatar with no platform subscriptions (Complete version)." },
  },
  aulas: {
    m0a1: { titulo: "What an AI-run construction company is", corpo: `
<p>A construction company run with AI is not a company without people. It's a company where the repetitive marketing, customer service and quoting tasks are done by AI assistants, and people keep what only they can do: decide, visit the site, close the deal.</p>
<p>In this course you build 5 pieces, in the order they pay off:</p>
<ol><li><b>Content that sells</b>: house Reels that people share.</li><li><b>From floor plan to image</b>: showing the house before it exists.</li><li><b>Automatic replies</b>: nobody is left without an answer.</li><li><b>Quote and proposal</b>: faster and with no missing chapters.</li><li><b>Sales page and ads</b>: turning views into requests.</li></ol>
<p>Everything we show is what we do every day at OBRASNET, a light steel frame home builder in Greater Lisbon, Portugal, with the account @obras_net.</p>
<div class="dica"><b>The rule that runs through the course:</b> AI does not invent numbers. Prices, areas, deadlines and standards come from you or from a source you can show. Every prompt in the kit already carries this rule.</div>` },
    m0a2: { titulo: "The tools and what they cost", corpo: `
<p>We only use tools that anyone can use on a phone or a computer. You don't need to code.</p>
<table><tr><th>What for</th><th>Tool</th><th>Note</th></tr>
<tr><td>Writing (scripts, replies, quotes)</td><td>Claude or ChatGPT</td><td>The paid plans read PDFs and larger images</td></tr>
<tr><td>House images</td><td>ChatGPT Images, Gemini, Midjourney or another</td><td>Use the one you already have</td></tr>
<tr><td>Editing the video</td><td>CapCut</td><td>Automatic captions</td></tr>
<tr><td>Voice (optional)</td><td>ElevenLabs</td><td>Only with your own voice and permission</td></tr>
<tr><td>Automatic replies on Instagram</td><td>ManyChat or similar</td><td>Keyword in the comment → message</td></tr></table>
<p>Check current prices on each tool's website: they change often.</p>
<div class="dica"><b>How to use the kit:</b> download the kit on the course page. Each file is a master prompt: you copy it, paste it into the AI, replace what's in [square brackets] and send.</div>` },
    m1a1: { titulo: "The format that worked best: the house on the lot", corpo: `
<p>On our account, the format with the most shares was "the house on the lot": the floor plan of a house on a real lot, the house appearing in realistic images, the sun showing which way the living room and bedrooms face.</p>
<p>Why it works: someone who owns a lot sees their problem solved ("does a house like this fit on my lot?") and sends the video to their husband, wife or business partner.</p>
<h3>The anatomy</h3>
<ol><li><b>0 to 3 s</b>: the house already in motion and a short line on screen. Never start with "hello".</li><li><b>Problem</b>: the narrow lot, the neighbor blocking the sun, the house in the middle of the lot wasting space.</li><li><b>Solution</b>: the floor plan, room by room, with the sun.</li><li><b>Mid-video hook</b>: "looks tight? wait."</li><li><b>Proof</b>: measurements, realistic images, the house at night.</li><li><b>Close</b>: "Comment [KEYWORD] and I'll send you the floor plan" + "Send it to…".</li></ol>
<div class="dica">A new image every 3 seconds. If the image stays still, people leave.</div>` },
    m1a2: { titulo: "The script in 5 minutes", corpo: `
<ol><li>Open the file <b>01 Reel Script</b> in the kit.</li><li>Fill in the house details: type of house, lot, what the house solves and the keyword to comment.</li><li>Paste it into the AI and ask for the script.</li><li>Read it out loud. If you stumble on a sentence, ask: "make this sentence shorter".</li><li>Check every number: if the AI wrote a number you didn't give it, delete it.</li></ol>
<p>A 40 to 60 second voiceover has about 100 to 150 words. More than that and you end up talking too fast.</p>
<div class="dica">Keep the scripts that worked in a folder. For the next house, give them to the AI as an example: "write in the same style as this one".</div>` },
    m1a3: { titulo: "Hooks, on-screen text and caption", corpo: `
<p>Use the file <b>02 Hooks and caption</b>. Ask for 10 hooks and choose with one test: "would the right person stop scrolling?"</p>
<ul><li><b>Curiosity</b>: "This lot is only 10 meters wide."</li><li><b>A concrete number</b>: only numbers that are yours and true.</li><li><b>A problem at home</b>: "Does your neighbor block your afternoon sun?"</li></ul>
<p>The caption works for search and for sharing: the words people search for at the start, an open question for them to comment and a request to send it to someone specific.</p>` },
    m1a4: { titulo: "Record or narrate: your face, your voice", corpo: `
<p>You have three options, from the simplest to the most work:</p>
<ol><li><b>Narrate over the images</b> with your phone. It's the fastest and works very well for the house-on-the-lot format.</li><li><b>A generated voice using your own voice</b> (ElevenLabs). You record a sample, the tool reads your scripts. Use only your own voice, with permission.</li><li><b>You on the job site</b>, talking to the camera: it builds trust, especially in proof videos.</li></ol>
<p>Edit in CapCut: images, voice, automatic captions (check the spelling), quiet music, and cut hard at the end so the video loops.</p>
<div class="dica">Acronyms and numbers in a generated voice: write them the way they're read ("three D", "P D F") and listen before you publish.</div>` },
    m1a5: { titulo: "Publish and measure what matters", corpo: `
<p>Views don't pay for builds. Look at these three numbers on every Reel:</p>
<ol><li><b>Shares</b>: someone sent the house to another person. That's the sign the topic hits home.</li><li><b>Comments with the keyword</b>: people who asked for the floor plan. They are leads.</li><li><b>Drop-off in the first 3 seconds</b>: if many people leave right away, the opening isn't holding them.</li></ol>
<p>In our experience, publishing many Reels on the same day split the reach between them. Publish less and better, and repeat what got the most shares.</p>` },
    m2a1: { titulo: "Read and check a floor plan with AI", corpo: `
<p>Before making images or quotes, check the floor plan. The AI reads the image or the PDF and lists rooms, areas and open questions.</p>
<ol><li>Use the file <b>03 Read and check a floor plan</b>.</li><li>Attach the plan in good resolution (the PDF exported from the project is best).</li><li>Check the sum of the areas against the total area. If it doesn't match, a room was misread.</li><li>Ask for the list of questions and take it to the architect or the client.</li></ol>
<div class="dica">The AI can misread a dimension. Anything that goes into a quote or to the client, confirm it on the plan yourself.</div>` },
    m2a2: { titulo: "Realistic images, always of the same house", corpo: `
<p>The most common mistake: every image comes out as a different house. The solution is the <b>visual bible</b>: one paragraph that describes the house and is repeated in every prompt.</p>
<ol><li>Use the file <b>04 Realistic images</b>: first the bible, then one prompt per shot.</li><li>Generate the facade in daylight. Only when it's right do you move on to the others.</li><li>For the same facade at night, give the daytime image as a reference.</li><li>Interiors: say where the window faces, so the view matches the plan.</li></ol>
<p>Always tell the client these are illustrative images of the project.</p>` },
    m2a3: { titulo: "Show the client: from PDF to yes", corpo: `
<p>People don't read floor plans; they imagine houses. Put into a single message or PDF:</p>
<ul><li>The facade by day and by night.</li><li>The living room and the kitchen.</li><li>The floor plan with the areas.</li><li>One line about the sun: "the living room gets sun during the afternoon".</li></ul>
<p>For houses you want to sell as a series, a 360° tour (walking inside the house on a phone) makes a big difference. At OBRASNET we do it as a separate service; see an example at casaslsf.com/visita-serra.</p>` },
    m3a1: { titulo: "Keyword comment → message with link", corpo: `
<p>This is the automation that brings the most leads: the person comments "PLAN" and immediately gets, by message, the link to the house page.</p>
<ol><li>Create the house page (module 5) or use a PDF with the floor plan.</li><li>In an Instagram automation tool (ManyChat or similar), create the rule: comment with the keyword → short public reply + private message.</li><li>Public reply: "I've sent you the floor plan by message". Don't ask people in public to follow the account.</li><li>Private message: <b>a single link, placed first</b>. In our experience, the second link in the same message wasn't clickable.</li><li>End with a question: "Do you have a lot? In what area?"</li></ol>
<div class="dica">Instagram only lets you send one automatic message per comment; the next ones only after the person replies.</div>` },
    m3a2: { titulo: "The assistant that qualifies leads", corpo: `
<p>With the file <b>05 Customer service assistant</b> you create the instructions for an assistant that replies on WhatsApp and Instagram like your best salesperson.</p>
<ol><li>Fill in the area where you work, the links and the figures the assistant is allowed to give.</li><li>Test it yourself first: pretend to be a client, ask the hard questions ("what's the price per m²?", "do you build in my area?").</li><li>Correct the instructions until the answers are yours.</li><li>Connect it to WhatsApp and Instagram with an automation tool (ManyChat, or an AI chatbot platform).</li></ol>
<p>Define the moment to hand the conversation over to a person: a lot in the right area + a timeline + a way to pay.</p>` },
    m3a3: { titulo: "Technical questions and criticism in the comments", corpo: `
<p>A comment with no reply is lost reach. A generic reply is worse. Use the file <b>06 Replies to comments</b>:</p>
<ul><li>Technical question → a technical answer, short and human.</li><li>Criticism → you say thanks, answer with a fact, don't argue. If they're right, admit it.</li><li>Price request → never in public; invite them to comment the keyword or send a message.</li></ul>
<p>Give the AI the list of technical facts you can state, with the source. That way it doesn't make things up.</p>` },
    m3a4: { titulo: "Following up without being annoying", corpo: `
<p>Most leads don't reply the first time. The file <b>07 Follow-up messages</b> writes 4 messages, one per week: useful, proof, objection, goodbye.</p>
<p>Rules: at most one per week, no fake pressure, and stop when the person asks you to stop.</p>` },
    m4a1: { titulo: "Bill of quantities with AI", corpo: `
<p>AI measures and counts very fast, but it invents easily. The file <b>08 Bill of quantities</b> forces every number to have a source: project, measured, supplier, company or assumption.</p>
<ol><li>Send the project PDF.</li><li>First ask for the scale calibration and the area check.</li><li>Then the bill of quantities, chapter by chapter.</li><li>Everything marked ASSUMPTION is a question, not a number.</li><li>Add your prices at the end (your price list stays with you; don't put it in public places).</li></ol>
<div class="dica">Mistakes we've seen in real quotes: exterior paving with a third of the project's area, stairs and railings forgotten, doors counted twice. You catch them all by counting with the project next to you.</div>` },
    m4a2: { titulo: "Checking quotes (yours and other people's)", corpo: `
<p>The file <b>09 Check a quote</b> puts the AI on the client's side: missing chapters, lines with no quantity, lump sums, allowances with no rule, and the 10 questions to ask.</p>
<p>Use it on every quote of yours before you send it. And when a client shows you another builder's quote, it's the best way to show, calmly, what's missing there.</p>` },
    m4a3: { titulo: "The proposal that closes", corpo: `
<p>A proposal that closes answers the doubts before they're asked. The file <b>10 Sales proposal</b> builds it in this order: cover with the image of the house, one-page summary (price including tax, timeline, payments), bill of quantities, what's included and excluded, payments by completed stage, real proof and acceptance.</p>
<p>Move the text into a document with your logo and export it as a PDF.</p>
<div class="dica">Payments by completed stage of the build, not by dates: the client trusts you more and the bank can follow along.</div>` },
    m5a1: { titulo: "The page for a house model", corpo: `
<p>Every house you show in a Reel deserves a page: that's where the automatic message sends people.</p>
<ol><li>Use the file <b>11 Sales page</b> for the text.</li><li>Build the page in a no-code website builder (the one you already use: WordPress, Wix, Hostinger, Carrd…). If you don't have hosting yet, we use Hostinger: <a href="{{L1}}" target="_blank" rel="noopener">hosting, business email and email marketing with a discount</a> If you already have several pages and a lot of traffic, there's the larger version: <a href="{{L2}}" target="_blank" rel="noopener">cloud hosting with a discount</a>. (Referral links: OBRASNET earns a commission, at no extra cost to you.)</li><li>One page, one goal: one main button, repeated at the end.</li><li>Add the images, the floor plan, what's included and the frequently asked questions.</li><li>Measure: how many people arrive from the message and how many click the button.</li></ol>` },
    m5a2: { titulo: "Several creatives from a single video", corpo: `
<p>In ads, a single video is rarely enough. The file <b>12 Ad creatives</b> turns one video into 8 creatives: different openings, short and full versions.</p>
<ol><li>Cut the versions in CapCut from the same video.</li><li>Put them all in a single ad set: Meta gives more budget to the ones that work.</li><li>After a few days, cut the worst and make variations of the best.</li></ol>` },
    m5a3: { titulo: "The number that decides: cost per lead", corpo: `
<p>Before you raise the budget, answer one question: <b>how much does each lead cost me and how many leads do I need to close one build?</b></p>
<p>Example math (with your own numbers): if each lead costs X and you close 1 build every Y leads, each build costs X × Y in ads. Compare that with the margin on the build. If it pays off, raise it little by little; if not, first improve the video, the page or the follow-up.</p>
<div class="dica">Only scale what already works. More money on a weak ad is just more money lost.</div>` },
    m6a1: { titulo: "Why have your own machine", corpo: `
<p>Auto-reply tools and avatar tools charge every month. In this module you build the same system we use at OBRASNET: the replies to comments and messages run on <b>n8n</b>, installed on a server of your own, and the avatar is generated on a <b>GPU rented by the hour</b>, only when you need it.</p>
<table><tr><th>Piece</th><th>Where it runs</th><th>What you pay</th></tr>
<tr><td>Replies on Instagram</td><td>n8n on a VPS</td><td>The VPS, by the month (lesson 6.2)</td></tr>
<tr><td>AI texts (optional)</td><td>The API of the AI you choose</td><td>Per use</td></tr>
<tr><td>Video with your avatar</td><td>ComfyUI on a rented GPU</td><td>Only the hours you use</td></tr></table>
<div class="dica">It's not "zero cost": you pay for the server and the GPU hours. You stop paying platform subscriptions and you own the system.</div>
<p>This module is more technical. Take it one step at a time and don't skip the checks at the end of each lesson.</p>` },
    m6a2: { titulo: "Installing n8n on a VPS", corpo: `
<ol><li>Buy a VPS. We use Hostinger; the <b>KVM 2</b> plan is enough to start. With our link you get a discount: <a href="{{L1}}" target="_blank" rel="noopener">rent the KVM 2 VPS</a>. (It's a referral link: OBRASNET earns a commission, at no extra cost to you.)</li>
<li>When choosing the system, pick the template with <b>n8n</b> already installed (it appears in the VPS application list). If it doesn't, choose Ubuntu and install n8n with Docker, following the official n8n documentation.</li>
<li>Open the address the panel gives you and create the n8n administrator account.</li>
<li>Connect a domain of your own (e.g. n8n.your-company.com) with HTTPS. Meta only accepts webhooks over HTTPS.</li></ol>
<div class="dica"><b>Check:</b> you open https://your-n8n/ on your phone and see the n8n login screen with the HTTPS padlock.</div>` },
    m6a3: { titulo: "Connecting Instagram to Meta's official API", corpo: `
<ol><li>The Instagram account has to be a <b>Professional</b> account (Business or Creator).</li>
<li>At developers.facebook.com create an app of the <b>Business</b> type and add the <b>Instagram</b> product → "API with Instagram login".</li>
<li>Add your Instagram account and generate the <b>access token</b>. Request the permissions for comments and for messages (instagram_business_manage_comments and instagram_business_manage_messages).</li>
<li>Keep the token in a safe place. Never put it in a video, a screenshot or a message.</li>
<li>To reply to comments from anyone, the app has to be published (Live mode). Follow what the Meta dashboard asks for the permissions; it may ask for business verification.</li></ol>
<div class="dica">The long-lived token lasts about 60 days. Set a reminder to renew it, or create a small workflow in n8n that renews it by itself.</div>` },
    m6a4: { titulo: "Importing the auto-reply workflow", corpo: `
<ol><li>Download the <b>Complete kit</b> and open the file fluxo_n8n_respostas_instagram.json in n8n: Workflows → Import from file.</li>
<li>Create the <b>Header Auth</b> credential: Name <code>Authorization</code>, Value <code>Bearer</code> + a space + your token. Choose it in the nodes "Resposta pública" (public reply) and "Mensagem privada" (private message).</li>
<li>In the node "Confirmar token", replace <code>muda-este-texto</code> with a text of your own.</li>
<li>In the node "Palavras-chave" (keywords), write your keywords, the public replies and the private messages (a single link, placed first).</li>
<li>Activate the workflow. In the Meta dashboard → Webhooks, paste the webhook's production address (it ends in /webhook/instagram-comentarios), the same text from step 3, and subscribe to the <b>comments</b> field.</li></ol>
<div class="dica"><b>Check:</b> with another account, comment one of your keywords on a post of yours. Within seconds you get the public reply and the private message. If not, open "Executions" in n8n and see which node it stopped at.</div>` },
    m6a5: { titulo: "Renting the GPU and installing the avatar with one command", corpo: `
<ol><li>Rent a GPU by the hour (we use Hostinger, in the panel → GPU). Choose a card with <b>at least 32 GB</b> of video memory and 64 GB of RAM; with 96 GB (RTX PRO 6000) there are no memory problems. Check the price per hour in the panel before you create it.</li>
<li>System: <b>Ubuntu 24.04</b>. Add your SSH key when you create the machine.</li>
<li>Copy <b>instalar_gpu.sh</b> and <b>workflow_avatar_minimax_h3_api.json</b> from the kit to the machine and run: <code>nohup bash ~/instalar_gpu.sh &gt; ~/install.log 2&gt;&amp;1 &amp;</code></li>
<li>In about 10 to 60 minutes (it depends on the machine's speed) ComfyUI is ready with MiniMax H3.</li>
<li>To open ComfyUI on your computer: <code>ssh -p PORT -L 8188:127.0.0.1:8188 ubuntu@IP</code> and then http://127.0.0.1:8188 in your browser.</li></ol>
<div class="dica"><b>Delete the machine when you're done.</b> A GPU left on with no work keeps charging. Save the videos to your computer first.</div>` },
    m6a6: { titulo: "Generating the video with your avatar", corpo: `
<ol><li><b>Voice first.</b> Generate the speech with your cloned voice (ElevenLabs, only your own voice and with permission) and cut it by sentence, into pieces of 5 to 10 seconds.</li>
<li>Send two photos of yourself to the <code>ComfyUI/input</code> folder (your face, sharp and from the front; and your outfit and the setting) and the pieces of voice to <code>ComfyUI/input/voz</code>.</li>
<li>Open the avatar workflow, choose the two photos, connect the piece of voice as <b>Audio 1</b> and paste the prompt from the file prompt_avatar_modelo.md with your description and your exact line.</li>
<li>Generate a test clip. Only when the face is right do you generate the rest.</li>
<li>Edit in CapCut: the clips, the original voice on top, a framing cut at every sentence (closer, wider) and images of your job site between the shots.</li></ol>
<div class="dica">Camera angles (from above, from the ground, from the side) don't come from the text alone: first take a photo of yourself at that angle and use it as the reference for that clip.</div>` },
  },
};
