/**
 * /reichman: resource page behind the QR code on the last slide of the Reichman lecture (22.12.2026).
 * Static HTML from the lecture materials, served as is.
 */
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#121312">
<meta name="robots" content="noindex, follow">
<title>Bring me one address | Realization</title>
<meta name="description" content="From the Reichman Real Estate Club talk: five locks, four questions, and one way to reach Asaf Eyzenkot.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;800;900&display=swap">
<style>
:root{--ink:#121312;--deep:#0b0b0b;--paper:#eeeade;--cream:#faf8f1;--y:#fdcc33;--y-dark:#815017;--line:#2e2f2c;--muted:#b9b7ad;--font:'Rubik',Arial,sans-serif}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--ink);color:var(--cream);font:400 17px/1.5 var(--font)}
h1,h2,h3,p,ul,ol{margin:0}
ul,ol{padding:0;list-style:none}
a{color:inherit}
:focus-visible{outline:3px solid var(--cream);outline-offset:3px}
.wrap{max-width:720px;margin:0 auto;padding-left:max(22px,env(safe-area-inset-left));padding-right:max(22px,env(safe-area-inset-right))}
.eyebrow{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--y)}

/* Hero */
.hero{padding:calc(env(safe-area-inset-top) + 28px) 0 44px}
.top{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:44px}
.brand{font-weight:800;font-size:19px;letter-spacing:-.03em;text-decoration:none}
.brand i{display:inline-block;width:7px;height:7px;background:var(--y);margin-left:2px;transform:translateY(-5px) rotate(-8deg)}
.cells{display:flex;gap:6px}
.cells i{width:13px;height:13px;background:var(--y)}
h1{font-size:clamp(46px,13vw,84px);font-weight:800;line-height:.98;letter-spacing:-.045em;margin-top:14px}
h1 em{font-style:normal;color:var(--y);display:block}
.lead{font-size:clamp(19px,5vw,23px);line-height:1.35;margin-top:20px;color:#e9e6dc;max-width:26ch}
.cta{display:flex;align-items:center;justify-content:center;gap:12px;min-height:60px;padding:14px 22px;border-radius:14px;background:var(--y);color:#141513;font-weight:800;font-size:19px;text-decoration:none;-webkit-tap-highlight-color:transparent;transition:transform .12s ease,background .15s ease}
.cta svg{width:26px;height:26px;fill:currentColor;flex:none}
.cta:active{transform:scale(.98)}
.hero .cta{margin-top:30px}
.fine{font-size:14.5px;color:var(--muted);margin-top:14px;line-height:1.45}
.second{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:26px;padding:16px 18px;border:1px solid #3d3e3a;border-radius:14px;text-decoration:none;-webkit-tap-highlight-color:transparent}
.second b{display:block;font-size:17px;font-weight:700}
.second span{display:block;font-size:14.5px;color:var(--muted)}
.second svg{width:22px;height:22px;fill:none;stroke:var(--y);stroke-width:2.4;flex:none}
@media(hover:hover) and (pointer:fine){.cta:hover{background:#ffd84d}.second:hover{border-color:var(--y)}}

/* Sections */
section{padding:48px 0}
h2{font-size:clamp(30px,8vw,44px);font-weight:800;line-height:1.04;letter-spacing:-.04em;margin-top:10px}
.sub{margin-top:12px;color:#d6d3c8;max-width:34ch}
.locks{margin-top:26px;border-top:1px solid var(--line)}
.locks li{display:grid;grid-template-columns:58px 1fr;gap:4px 14px;padding:18px 0;border-bottom:1px solid var(--line)}
.locks .n{grid-row:1 / span 2;display:flex;gap:3px;align-items:flex-start;padding-top:8px}
.locks .n i{width:9px;height:9px;background:#3a3d3b}
.locks .n i.on{background:var(--y)}
.locks b{font-size:21px;font-weight:800;letter-spacing:-.02em;line-height:1.15}
.locks b span{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-left:8px;vertical-align:2px}
.locks p{color:#e3e0d6;font-size:17px}

.paper{background:var(--paper);color:#181a19}
.paper .eyebrow{color:var(--y-dark)}
.sixty{margin-top:24px;border-top:2px solid #1817172e}
.sixty li{display:grid;grid-template-columns:74px 1fr;gap:12px;align-items:baseline;padding:15px 0;border-bottom:2px solid #1817172e;font-size:19px;line-height:1.3}
.sixty b{font-size:15px;font-weight:800;color:var(--y-dark);font-variant-numeric:tabular-nums}

.bring{margin-top:24px;display:grid;gap:10px}
.bring li{display:flex;gap:14px;align-items:baseline;padding:16px 18px;background:#1b1c1a;border-radius:14px;font-size:18px;line-height:1.3}
.bring b{color:var(--y);font-weight:800;font-size:15px;font-variant-numeric:tabular-nums}
.note{margin-top:18px;font-size:15px;color:var(--muted)}
.bring-cta{margin-top:26px}

/* Social bar */
.social{background:var(--deep);padding:34px 0;border-top:1px solid var(--line)}
.bar{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:16px}
.bar a{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 4px 12px;border-radius:14px;background:#1b1c1a;border:1px solid var(--line);text-decoration:none;font-size:12px;font-weight:500;color:#d6d3c8;-webkit-tap-highlight-color:transparent;transition:background .15s ease,color .15s ease,transform .15s ease}
.bar svg{width:25px;height:25px;fill:currentColor}
.bar a.wa{background:var(--y);border-color:var(--y);color:#141513}
.bar a:active{transform:scale(.96);background:var(--y);color:#141513}
@media(hover:hover) and (pointer:fine){.bar a:hover{background:var(--y);color:#141513;transform:translateY(-2px)}}

/* Footer */
footer{background:var(--deep);padding:8px 0 calc(110px + env(safe-area-inset-bottom))}
.me{display:flex;align-items:center;gap:14px;padding-top:22px;border-top:1px solid var(--line)}
.me img{width:60px;height:60px;border-radius:50%;object-fit:cover;border:2px solid var(--y);flex:none}
.me b{display:block;font-size:18px;font-weight:800;letter-spacing:-.02em}
.me span{display:block;font-size:14px;color:var(--muted)}

/* Sticky action on phones */
.dock{position:fixed;left:0;right:0;bottom:0;z-index:5;padding:10px max(14px,env(safe-area-inset-left)) calc(10px + env(safe-area-inset-bottom));background:linear-gradient(transparent,#0b0b0bf2 34%);transform:translateY(110%);transition:transform .25s ease}
.dock.on{transform:none}
.dock .cta{min-height:54px;font-size:17px;box-shadow:0 10px 30px #0009;max-width:720px;margin:0 auto}
@media(min-width:760px){.dock{display:none}footer{padding-bottom:44px}.bar{gap:12px}.bar a{font-size:13px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
</head>
<body>
<header class="hero">
  <div class="wrap">
    <div class="top">
      <a class="brand" href="https://realization.world/" aria-label="Realization">Realization<i></i></a>
      <span class="cells" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
    </div>
    <p class="eyebrow">Reichman Real Estate Club · 22 December 2026</p>
    <h1>Bring me <em>one address.</em></h1>
    <p class="lead">You don’t need a deal. A building you walk past every day is enough.</p>
    <a class="cta" id="main-cta" href="https://wa.me/972528289437?text=Hi%20Asaf%2C%20I%20was%20at%20the%20Reichman%20talk.%20One%20address%3A%20" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>Send it on WhatsApp</a>
    <p class="fine">Tell me what you see there and where it’s stuck. Leave private documents out of the first message.</p>
    <a class="second" href="https://schedule.realization.co.il/20-minute-intro-meeting-asaf?utm_source=reichman&amp;utm_medium=qr&amp;utm_campaign=en-2212" target="_blank" rel="noopener">
      <span><b>Prefer to talk?</b><span>A 20-minute intro call, free. Pick a time.</span></span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
    </a>
  </div>
</header>

<main>
  <section>
    <div class="wrap">
      <p class="eyebrow">5 markets, 5 locks</p>
      <h2>Five questions for any deal</h2>
      <p class="sub">Each market in the talk was held by a different lock. Your address has one too.</p>
      <ol class="locks">
        <li><span class="n" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i><i></i></span><b>Credit<span>Argentina</span></b><p>Can the buyer actually buy?</p></li>
        <li><span class="n" aria-hidden="true"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></span><b>Location<span>Spain</span></b><p>Can the people who need it actually live there?</p></li>
        <li><span class="n" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></span><b>Ownership<span>Poland</span></b><p>Who has the right to act?</p></li>
        <li><span class="n" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span><b>Affordability<span>Israel</span></b><p>Who can afford what is being built?</p></li>
        <li><span class="n" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span><b>Coordination<span>Portugal</span></b><p>Can everyone agree on what exists?</p></li>
      </ol>
    </div>
  </section>

  <section class="paper">
    <div class="wrap">
      <p class="eyebrow">Field notes</p>
      <h2>Read any market in 60 seconds</h2>
      <ol class="sixty">
        <li><b>0–15s</b>Who needs this place?</li>
        <li><b>15–30s</b>What’s stopping them?</li>
        <li><b>30–45s</b>Who can decide, and what evidence would they accept?</li>
        <li><b>45–60s</b>What evidence would make you walk away?</li>
      </ol>
    </div>
  </section>

  <section>
    <div class="wrap">
      <p class="eyebrow">Let’s talk</p>
      <h2>What people bring me</h2>
      <ol class="bring">
        <li><b>01</b>A property that’s stuck, or a deal you’re weighing.</li>
        <li><b>02</b>A plan to invest in Portugal.</li>
        <li><b>03</b>A market you’re researching.</li>
      </ol>
      <p class="note">You won’t find prices or returns on this page. Deals and numbers are a one-to-one conversation.</p>
      <a class="cta bring-cta" href="https://wa.me/972528289437?text=Hi%20Asaf%2C%20I%20was%20at%20the%20Reichman%20talk.%20One%20address%3A%20" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>Send one address</a>
    </div>
  </section>
</main>

<section class="social" aria-label="Contact and channels">
  <div class="wrap">
    <p class="eyebrow">More cases, every week</p>
    <nav class="bar">
      <a class="wa" href="https://wa.me/972528289437" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>WhatsApp</a>
      <a href="https://www.linkedin.com/in/sufzen" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2zM8 19H5V9.5h3zM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5zM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3V9.5h2.9v1.3a3.2 3.2 0 0 1 2.9-1.6c3 0 3.6 2 3.6 4.6z"/></svg>LinkedIn</a>
      <a href="https://www.instagram.com/suf.zen/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 3.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5.3 5.3 4 8 3.9c1 0 1.3-.1 4-.1zM12 2c-2.7 0-3.1 0-4.1.1C4.3 2.2 2.2 4.3 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.2 3.6 2.2 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.6-.2 5.7-2.2 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.2-3.6-2.2-5.7-5.8-5.8C15.1 2 14.7 2 12 2z"/></svg>SUF ZEN</a>
      <a href="https://www.youtube.com/channel/UC4iI6gWzbwtdd-z-O-Al_bQ" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z"/></svg>YouTube</a>
      <a href="mailto:info@realization.world?subject=Reichman%20intro%20with%20Asaf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5h17A1.5 1.5 0 0 1 22 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17.5v-11A1.5 1.5 0 0 1 3.5 5zm.9 2 7.6 5.4L19.6 7zM4 8.700V17h16V8.700l-8 5.700z"/></svg>Email</a>
    </nav>
  </div>
</section>

<footer>
  <div class="wrap">
    <div class="me">
      <img src="data:image/jpeg;base64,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" alt="Asaf Eyzenkot" width="60" height="60">
      <div><b>Asaf Eyzenkot</b><span>Realization. Untapped potential. Realized.</span></div>
    </div>
  </div>
</footer>

<div class="dock" id="dock"><a class="cta" href="https://wa.me/972528289437?text=Hi%20Asaf%2C%20I%20was%20at%20the%20Reichman%20talk.%20One%20address%3A%20" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>Send one address on WhatsApp</a></div>
<script>
(function(){var dock=document.getElementById('dock'),main=document.getElementById('main-cta');
if(!('IntersectionObserver' in window)){dock.classList.add('on');return}
new IntersectionObserver(function(e){dock.classList.toggle('on',!e[0].isIntersecting)}).observe(main)})();
</script>
</body>
</html>`;

export const dynamic = "force-static";

export function GET() {
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300" } });
}
