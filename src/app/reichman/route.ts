/**
 * /reichman: the resource page behind the QR code on the last slide of Asaf's Reichman lecture (22.12.2026).
 * Asaf asked for it on 13.12.2026 (Task: Reichman English lecture, decision 5). The page is the lecture
 * team's file (lectures/reichman-2027-en/v2/reichman.html in realization-studio), served as is.
 */
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Read Any Market in 60s | Realization</title>
<style>*{box-sizing:border-box}body{margin:auto;max-width:690px;padding:6vh 6vw 60px;background:#141413;color:#faf8f1;font:18px/1.46 Arial,sans-serif}h1{font-size:clamp(42px,7vw,68px);line-height:1;letter-spacing:-.05em}b,a,small{color:#fdcc33}small{letter-spacing:.1em}p{margin:12px 0 26px}article{border-top:1px solid #555;padding:15px 0}a{display:inline-block;padding:12px 14px 12px 0}h2{margin:36px 0 0}.contact{background:#fdcc33;padding:14px;color:#171717;font-weight:bold}</style>
<small>REALIZATION. &nbsp; REICHMAN REAL ESTATE CLUB</small>
<h1>Read Any Market in 60s</h1>
<p>Pick one address. Who needs it? What’s stopping them? Who can change that? What evidence would make you walk away?</p>
<article><b>Argentina / Credit</b><br>Would a local buyer qualify for the mortgage at today’s asking price?</article>
<article><b>Spain / Location</b><br>Can the person who needs a home get to work from the vacant one?</article>
<article><b>Poland / Ownership</b><br>Whose rights are at stake? Ask local counsel to check the property history and who can act today.</article>
<article><b>Portugal / Coordination</b><br>Do the registry, tax file and lender describe the same building?</article>
<article><b>Israel / Affordability</b><br>What keeps a household from moving in? Test the deposit, monthly payment and delivery date separately.</article>
<h2>Bring me one address</h2>
<p>Tell me what you see there and where you got stuck. We can talk through a project, an advisory question or a possible collaboration. Leave private documents out of your first message.</p>
<a class="contact" href="https://wa.me/972528289437">Book an intro with Asaf via WhatsApp</a><br>
<a href="mailto:info@realization.world?subject=Reichman%20intro%20with%20Asaf">Email Asaf</a><a href="https://www.linkedin.com/in/sufzen">LinkedIn</a><a href="https://www.instagram.com/suf.zen/">SUF ZEN on Instagram</a><a href="https://realizeos.ai/">RealizeOS</a>
<p>Asaf Eyzenkot<br>Realization. Untapped potential. Realized.</p></html>`;

export const dynamic = "force-static";

export function GET() {
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300" } });
}
