/**
 * Asks the engine (n8n, My-Engine flows/acknowledgement) to send the visitor an acknowledgement.
 * It gets five fields and nothing else: email, lang, source, first_name, line. The message never leaves here.
 * Off until ACK_WEBHOOK_URL and ACK_WEBHOOK_SECRET are both set on the server.
 * Same rules as packages/forms/src/ack.ts in realization-sites; change both together.
 */
type Env = Record<string, string | undefined>;
export type BusinessLine = "realization" | "realizeos" | "arena";
/** Not here: the webinar and the deal-check guide (they send their own email) and MCP briefs (the address is unverified). */
export type AckSource = "contact" | "opportunity" | "deal-check";

const TITLES = new Set(["mr", "mrs", "ms", "miss", "sir", "dr", "dra", "prof", "eng", "arq", "adv", "sr", "sra", "srta", "dom", "don", "dona", "doña", "doctor", "doctora", "professor", "professora", "profesor", "profesora", "engineer", "engenheira", "ingeniero", "ingeniera", "arquiteta", "arquitecto", "arquitecta", "architect", "advogado", "advogada", "abogado", "abogada", "senhor", "senhora", "señor", "señora", "señorita", "mister", "madam", "דוקטור", "אדריכל", "אדריכלית", "מהנדס", "מהנדסת", "doutor", "doutora", "engenheiro", "arquiteto", "מר", "גב", "גברת", "דר", "פרופ", "פרופסור", "עוד", "רב", "הרב", "אדון"]);

/**
 * First word of the full name, only when it plainly is a name: letters only, 2 to 20 of them, not a title.
 * Anything else gives "" and the greeting drops the name, so a bot cannot put an advert in our email.
 */
export function firstName(fullName: string) {
  const word = fullName.normalize("NFC").trim().split(/\s+/)[0] ?? "";
  if (!/^\p{L}[\p{L}\p{M}]*$/u.test(word) || /[ªº]/.test(word)) return "";
  const letters = word.match(/\p{L}/gu)?.length ?? 0;
  return letters < 2 || letters > 20 || word.length > 40 || TITLES.has(word.toLowerCase()) ? "" : word;
}

/** The venture behind the case page the visitor came from (Asaf, 25.12.2026); Realization when unsure. */
export function businessLine(source: AckSource, ref: string): BusinessLine {
  if (source !== "opportunity") return "realization";
  const page = ref.toLowerCase();
  if (page === "arena-barreiro") return "arena";
  if (page === "realizeos" || page === "ai-adoption-architecture-firm") return "realizeos";
  return "realization";
}

/** Never throws: the lead is already saved, so a failure is only logged, without the visitor's details. */
export async function acknowledge(lead: { name: string; email: string; ref: string }, source: AckSource, env: Env = process.env, doFetch: typeof fetch = fetch) {
  const url = env.ACK_WEBHOOK_URL;
  const secret = env.ACK_WEBHOOK_SECRET;
  if (!url || !secret) return false;
  try {
    const response = await doFetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Engine-Secret": secret },
      // Every form that gets here is on an English page.
      body: JSON.stringify({ email: lead.email, lang: "en", source: `world-${source}`, first_name: firstName(lead.name), line: businessLine(source, lead.ref) }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return true;
  } catch (error) {
    console.error(`Acknowledgement request failed (${source})`, error instanceof Error ? error.message : "unknown error");
    return false;
  }
}
