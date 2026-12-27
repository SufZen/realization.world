import { resolve4 } from "node:dns/promises";
import { isIP } from "node:net";
import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import { leadSubject } from "@/lib/leads-sheet";
import { describeRegistration, webinar, type Registration } from "@/lib/webinar";

/**
 * Outbound mail for the opportunity brief. Same SMTP setup and variables as the
 * Live Lab form (docs/handoff/livelab.md), so one relay configuration serves both:
 * SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, SUBMISSION_NOTIFY_EMAIL.
 */

/**
 * The Workspace SMTP relay allow-lists the server's IPv4 address only, and
 * nodemailer (v9+) may connect over IPv6. So we resolve the relay's IPv4
 * address ourselves, connect to it, and verify TLS against the real hostname.
 */
async function ipv4For(host: string): Promise<string> {
  if (isIP(host)) return host;
  const [address] = await resolve4(host);
  return address ?? host;
}

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function createMailer() {
  const host = process.env.SMTP_HOST;
  if (!host) return null;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const options: SMTPTransport.Options = {
    host: await ipv4For(host),
    port,
    secure: port === 465,
    name: "realization.co.il",
    requireTLS: port !== 465,
    tls: { servername: host },
    // A relay that hangs must not hold the visitor's form (nodemailer waits minutes by default).
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
    ...(user && pass ? { auth: { user, pass } } : {}),
  };
  return nodemailer.createTransport(options);
}

export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SUBMISSION_NOTIFY_EMAIL);
}

export type Brief = {
  path: string;
  name: string;
  email: string;
  organization: string;
  geography: string;
  brief: string;
  context: string;
  ref: string;
};

// Webinar email frame: the Realization × Montreza logos, the webinar image, and links to Asaf's channels.
// Images are hosted with the mailing service (Listmonk media), so they stay reachable from inboxes.
const EMAIL_ASSETS = "https://lists.realization.world/uploads/";
const SOCIAL_LINKS: Array<[string, string, string]> = [
  ["LinkedIn", "https://www.linkedin.com/in/sufzen", "linkedin-in"],
  ["Instagram", "https://www.instagram.com/suf.zen", "instagram"],
  ["Facebook", "https://facebook.com/101076789348095", "facebook-f"],
  ["YouTube", "https://www.youtube.com/channel/UC4iI6gWzbwtdd-z-O-Al_bQ", "youtube"],
  ["TikTok", "https://www.tiktok.com/@suf.zen", "tiktok"],
  ["X", "https://x.com/Suf_Zen", "x-twitter"],
];

function brandedEmail(content: string) {
  const icons = SOCIAL_LINKS.map(
    ([name, url, icon]) =>
      `<a href="${url}" style="display:inline-block;margin:0 5px"><img src="${EMAIL_ASSETS}webinar-v2-social-${icon}.png" width="36" height="36" alt="${name}" style="display:block;width:36px;height:36px;border:0"></a>`,
  ).join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f2"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border:3px solid #000">
<tr><td align="center" style="padding:14px 20px;border-bottom:1px solid #e6e2d6"><img src="${EMAIL_ASSETS}webinar-v2-lockup.png" width="440" alt="Realization בשיתוף Montreza" style="display:block;width:100%;max-width:440px;height:auto;border:0"></td></tr>
<tr><td style="padding:0"><img src="${EMAIL_ASSETS}webinar-v2-hero-confirm.jpg" width="594" alt="נרשמת! שמרנו לך מקום. אסף איזנקוט ויבגני גורקוב" style="display:block;width:100%;height:auto;border:0"></td></tr>
<tr><td style="padding:24px 32px">${content}</td></tr>
<tr><td dir="rtl" align="center" style="padding:16px 20px;background:#FDCC33;font-family:Arial,sans-serif;font-size:14px;color:#000"><b>עקבו אחרינו</b><div style="margin-top:8px">${icons}</div></td></tr>
</table></td></tr></table>`;
}

export async function sendWebinarRegistration(reg: Registration) {
  const to = process.env.SUBMISSION_NOTIFY_EMAIL;
  const transporter = await createMailer();
  if (!to || !transporter) throw new Error("Mail is not configured");
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || to;
  const { role, market } = describeRegistration(reg);

  await transporter.sendMail({
    from,
    to,
    replyTo: { name: reg.name, address: reg.email },
    subject: `Webinar registration — ${reg.ref || "direct"} — ${reg.name}`,
    text: [
      `Name: ${reg.name}`,
      `Email: ${reg.email}`,
      `Phone: ${reg.phone || "—"}`,
      `Company: ${reg.company || "—"}`,
      `Role: ${role}`,
      `Active in: ${market}`,
      `Open to a live mini-audit: ${reg.liveAudit ? "yes" : "no"}`,
      `Came from: ${reg.ref || "—"}`,
      "",
      "Problem they most want solved:",
      reg.pain || "—",
    ].join("\n"),
  });

  const firstName = reg.name.trim().split(/\s+/)[0] || reg.name;
  const confirmation = [
    `שלום ${firstName},`,
    "",
    "תודה שנרשמת, שמרנו לך מקום.",
    "",
    `${webinar.title}.`,
    `${webinar.dateLabel}, ${webinar.timeLabel}. ${webinar.durationLabel}, בשידור חי.`,
    `מארחים: ${webinar.hostNames} (${webinar.hosts}).`,
    "",
    "בדקות הקרובות תגיע אליך הזמנה ליומן מ־Google Calendar, ובה הקישור לשידור. כדאי לאשר אותה: כך הוובינר נכנס ליומן ותגיע גם תזכורת.",
    "יום לפני ובבוקר הוובינר נשלח גם תזכורת במייל.",
    "אם ההזמנה לא הגיעה, כדאי לבדוק בתיקיית הספאם או פשוט לענות למייל הזה.",
    "",
    "הוובינר מוקלט, וההקלטה תישלח לכל הנרשמים.",
    "",
    "רוצה שנתייחס לבעיה מסוימת? אפשר לענות למייל הזה ולספר עליה.",
    "",
    "נתראה,",
    "אסף איזנקוט, Realization",
  ];

  // The confirmation is a courtesy: the registration already reached us, so a failure here is only logged.
  try {
    await transporter.sendMail({
      from: { name: "אסף איזנקוט", address: from },
      to: { name: reg.name, address: reg.email },
      replyTo: to,
      subject: `נרשמת לוובינר: ${webinar.shortTitle}`,
      text: confirmation.join("\n"),
      // Right-to-left HTML, so mail apps keep the Hebrew word order around the English names.
      html: brandedEmail(
        `<div dir="rtl" style="text-align:right;font-family:Arial,sans-serif;font-size:16px;line-height:1.65;color:#141414">${confirmation
          .map((row) => (row ? escapeHtml(row) : ""))
          .join("<br>")}</div>`,
      ),
    });
  } catch (error) {
    console.error("Webinar confirmation failed to send", error instanceof Error ? error.name : "unknown error");
  }
}

export async function sendBrief(brief: Brief) {
  const to = process.env.SUBMISSION_NOTIFY_EMAIL;
  // A fresh transport per brief: volume is low and relay addresses can change.
  const transporter = await createMailer();
  if (!to || !transporter) throw new Error("Mail is not configured");

  await transporter.sendMail({
    // SMTP_FROM keeps the sender on the relay's allow-listed domain.
    from: process.env.SMTP_FROM || process.env.SMTP_USER || to,
    to,
    replyTo: { name: brief.name, address: brief.email },
    subject: leadSubject(brief),
    text: [
      `Path: ${brief.path}`,
      `Name: ${brief.name}`,
      `Email: ${brief.email}`,
      `Organization: ${brief.organization || "—"}`,
      `Geography: ${brief.geography || "—"}`,
      `Came from: ${brief.ref || "—"}`,
      "",
      "Opportunity / need:",
      brief.brief,
      "",
      "Rights, evidence or constraints:",
      brief.context || "—",
    ].join("\n"),
  });
}

export type GuideLead = { name: string; email: string; role: string; market: string; ref: string; openCount: number; checklist: string };

/**
 * Deal-check guide email gate (/deal-check-guide): a lead notification to our inbox, then the
 * person's checklist to them. The notification must go through; the copy to the person is
 * reported back, so the page can say whether it was sent.
 */
export async function sendGuideLead(lead: GuideLead) {
  const to = process.env.SUBMISSION_NOTIFY_EMAIL;
  const transporter = await createMailer();
  if (!to || !transporter) throw new Error("Mail is not configured");
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || to;

  await transporter.sendMail({
    from,
    to,
    replyTo: { name: lead.name, address: lead.email },
    subject: `Deal-check guide lead — ${lead.ref || "direct"} — ${lead.name}`,
    text: [
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Role: ${lead.role}`,
      `Market: ${lead.market}`,
      `Open questions: ${lead.openCount} of 7`,
      `Came from: ${lead.ref || "—"}`,
      "",
      "Their checklist:",
      lead.checklist,
    ].join("\n"),
  });

  const firstName = lead.name.trim().split(/\s+/)[0] || lead.name;
  const body = [
    `שלום ${firstName},`,
    "",
    "הנה הרשימה האישית שלכם מהמדריך, כדי שתהיה בהישג יד בפגישה הבאה:",
    "",
    lead.checklist,
    "",
    `ב־20.10 בוובינר נראה איך AI עושה את שבע הבדיקות האלה מלינק אחד, בזמן אמת, ואיפה עדיין צריך אדם. ${webinar.dateLabel}, ${webinar.timeLabel}. חינם: https://realization.world/webinar?ref=guide-email`,
    "",
    "שאלה על עסקה מסוימת? אפשר פשוט לענות למייל הזה.",
    "",
    "אסף איזנקוט, Realization · יבגני גורקוב, Montreza",
  ];
  try {
    await transporter.sendMail({
      from: { name: "אסף איזנקוט", address: from },
      to: { name: lead.name, address: lead.email },
      replyTo: to,
      subject: "הרשימה שלכם: מה לשאול לפני שמתקדמים עם עסקה",
      text: body.join("\n"),
      html: `<div dir="rtl" style="max-width:600px;margin:0 auto;border:3px solid #000;font-family:Arial,sans-serif;font-size:16px;line-height:1.65;color:#141414;text-align:right"><div style="height:8px;background:#FDCC33"></div><div style="padding:24px 28px">${body
        .map((row) => (row ? escapeHtml(row) : ""))
        .join("<br>")
        .replace(/\n/g, "<br>")}</div></div>`,
    });
    return true;
  } catch (error) {
    console.error("Guide checklist email failed to send", error instanceof Error ? error.message : "unknown error");
    return false;
  }
}
