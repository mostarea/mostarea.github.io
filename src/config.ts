export const config = {
  /** Paste your Apps Script web app URL here (see apps-script/Code.gs). Empty = the form opens the visitor's email app. */
  quoteEndpoint: 'https://script.google.com/macros/s/AKfycbyFZbrasM8-kFhRGEH6w4f6YMHQZW93HLWDTBAH7iTBB0HIQl1MB0v3FQiVTfu1qv2w/exec',
  email: 'ma.asmamostare@gmail.com',
  /** International format, digits only. */
  whatsapp: '212698416538',
  linkedin: 'https://www.linkedin.com/in/asma-mostare',
  cv: './CV-Asma-Mostare.pdf',
};

export type QuoteRequest = {
  reason: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  budget: string;
  timeline: string;
  message: string;
  lang: string;
  website: string; // honeypot, must stay empty
};

/**
 * Sends the form to Google Apps Script and checks its answer.
 * text/plain keeps it a "simple" request (Apps Script can't answer CORS preflights);
 * the reply carries Access-Control-Allow-Origin: *, so it can be read.
 * Throws if the network fails or the script answers { ok: false }.
 */
export async function sendQuote(data: QuoteRequest) {
  const res = await fetch(config.quoteEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(data),
  });
  const reply = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!res.ok || !reply?.ok) throw new Error(reply?.error || `HTTP ${res.status}`);
}
