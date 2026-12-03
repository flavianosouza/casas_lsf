declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
    fbq: (...args: unknown[]) => void;
  }
}

function trackEvent(eventName: string, parameters?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return;
  if (!window.gtag) return;
  window.gtag('event', eventName, {
    ...parameters,
    send_to: 'G-9HVPSLW5W5',
  });
}

// Envia o mesmo sinal ao pixel da Meta (CASAS LSF 209600556259611)
function metaTrack(eventName: string, parameters?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined' || !window.fbq) return;
  window.fbq('track', eventName, parameters || {});
}

export function trackWhatsAppClick(source: string) {
  trackEvent('whatsapp_click', { event_category: 'conversao', event_label: source, value: 1 });
  // O Contact da Meta é enviado por um ouvinte global no layout.tsx (qualquer link wa.me em qualquer página)
}

export function trackGerarEstudo(tipologia: string, area: string) {
  trackEvent('gerar_estudo_submit', { event_category: 'conversao', tipologia, area, value: 5 });
  metaTrack('Lead', { content_name: 'gerar_estudo', content_category: tipologia });
}

export function trackExitIntentShown() {
  trackEvent('exit_intent_shown', { event_category: 'engajamento', event_label: 'modal' });
}

export function trackExitIntentConvert() {
  trackEvent('exit_intent_convert', { event_category: 'conversao', value: 3 });
  metaTrack('Lead', { content_name: 'exit_intent' });
}

export function trackEngagedReader(slug: string) {
  trackEvent('engaged_reader', { event_category: 'engajamento', event_label: slug, value: 2 });
}

export function trackDeepScroll(slug: string) {
  trackEvent('deep_scroll', { event_category: 'engajamento', event_label: slug });
}

// ─── Meta Pixel ───
export function trackMetaLead(eventId: string) {
  if (typeof window === 'undefined' || !window.fbq) return;
  window.fbq('track', 'Lead', {
    content_name: 'analise_planta',
    content_category: 'campanha',
  }, { eventID: eventId });
}

export function trackAnalisePlantaSubmit() {
  trackEvent('analise_planta_submit', { event_category: 'conversao', value: 5 });
}

// Lead para a Meta a partir de qualquer formulário do site
export function trackLeadMeta(origem: string) {
  metaTrack('Lead', { content_name: origem });
}
