// Confirmar o número antes de publicar.
export const WHATSAPP_NUMBER = "5515991761884";

export type Respostas = { nome: string; email: string; telefone: string; segmento: string; projeto: string };

/** Mensagem pronta com as respostas do formulário. Os dados seguem só nesta mensagem. */
export function buildWhatsappUrl(r: Respostas, plataforma?: string) {
  const texto = [
    "Olá! Quero receber um diagnóstico técnico",
    "",
    ...(plataforma ? [`*Plataforma:* ${plataforma}`] : []),
    `*Nome:* ${r.nome.trim()}`,
    `*Telefone:* ${r.telefone.trim()}`,
    `*E-mail:* ${r.email.trim()}`,
    `*Segmento:* ${r.segmento.trim()}`,
    `*Descrição breve:* ${r.projeto.trim()}`,
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
}

// IDs de rastreamento. Defina no arquivo .env (veja .env.example). Vazio = script não carrega.
export const META_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID ?? "").trim();
export const GA4_ID = (import.meta.env.VITE_GA4_ID ?? "").trim();

export const NAV_LINKS = [
  { label: "Diagnóstico", href: "#entregas" },
  { label: "Método", href: "#metodo" },
  { label: "Quem somos", href: "#sobre" },
  { label: "Investimento", href: "#oferta" },
  { label: "Dúvidas", href: "#duvidas" },
] as const;
