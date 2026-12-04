import { GA4_ID, META_PIXEL_ID } from "@/config";

/**
 * Rastreamento com consentimento (LGPD).
 * Nada carrega antes do aceite. A escolha fica em localStorage.
 */

export type Consent = "aceito" | "recusado";
export type CtaLocation = "hero" | "oferta" | "oferta-meta" | "oferta-google" | "cta-final" | "navbar" | "rodape";

const CONSENT_KEY = "vilane-consentimento";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  loaded: boolean;
  version: string;
  push: unknown;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let loaded = false;

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "aceito" || v === "recusado" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(value: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* armazenamento indisponível: a escolha vale só para esta visita */
  }
  if (value === "aceito") loadTracking();
}

function injectScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadGA4(id: string) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag exige o objeto arguments, não um array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });
  injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
}

function loadMetaPixel(id: string) {
  if (window.fbq) return;
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue.push(args);
  } as Fbq;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  window.fbq = n;
  window._fbq = n;
  injectScript("https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", id);
  window.fbq("track", "PageView");
}

export function loadTracking() {
  if (loaded) return;
  loaded = true;
  if (GA4_ID) loadGA4(GA4_ID);
  if (META_PIXEL_ID) loadMetaPixel(META_PIXEL_ID);
}

/** Disparado no clique de qualquer botão de WhatsApp. */
export function trackWhatsAppClick(location: CtaLocation) {
  if (!loaded) return;
  window.fbq?.("track", "Contact", { location });
  window.gtag?.("event", "generate_lead", { location, method: "whatsapp" });
}
