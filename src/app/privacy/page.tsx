import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { contactEmail } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Privacy notice",
  "How Realization Unipessoal LDA handles the personal data you send through realization.world.",
  "/privacy",
);

// ManyChat transfer line: manychat.com/legal/dpa (effective 16.10.2026, Annex 3: DPF + EU SCCs Module Two)
// and the DPF list at dataprivacyframework.gov (ManyChat, EU-U.S. DPF: Active). Both checked 29.11.2026.
const updated = "29 November 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero index="§" eyebrow="PRIVACY NOTICE" title="Your data, | used only to reply." intro={`Plain language, no tracking cookies. Last updated ${updated}.`} theme="light" />
      <section className="section">
        <div className="container legal-copy">
          <section>
            <h2>Who is responsible</h2>
            <p>Realization Unipessoal LDA (NIPC 517298961), Largo José Afonso 44, Setúbal, Portugal, is the controller of personal data collected on realization.world. Contact: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
          </section>
          <section>
            <h2>What we collect, and why</h2>
            <ul>
              <li><strong>Opportunity briefs.</strong> When you use the <Link href="/bring-an-opportunity">brief form</Link>, we receive your name, email address, and whatever you choose to write about your organisation, geography and opportunity. We use it only to assess the brief and reply to you. The legal basis is your consent and steps you ask us to take before a possible contract (GDPR art. 6(1)(a) and (b)).</li>
              <li><strong>Deal checks.</strong> When you use the <Link href="/services/real-estate#deal-check">deal check form</Link>, we receive the listing link, your plan for it, your name, email address, phone number if you give it, and any notes. We use them to analyse that listing and send you the numbers, and may follow up once about that deal. The legal basis is your consent and steps you ask us to take before a possible contract (GDPR art. 6(1)(a) and (b)).</li>
              <li><strong>Email, WhatsApp and booking.</strong> If you write to us or book a call, we receive what you send and the details the booking tool (TidyCal) asks for, and use them to reply and hold the meeting.</li>
              <li><strong>Deal-check guide.</strong> When you open your checklist in the <Link href="/deal-check-guide">deal-check guide</Link>, we receive your name, email address, the role and market you picked and your answers to the seven checks. We use them to email you the checklist and, if you agreed, send occasional emails about real estate and AI; you can unsubscribe at any time. The legal basis is your consent (GDPR art. 6(1)(a)). As with webinar registrations, we tell Meta that a sign-up happened, with your email address in hashed form, your IP address and browser type, and the ad click id from the link you followed.</li>
              <li><strong>Webinar registrations.</strong> When you register for a webinar, we receive your name, email address, phone number if you give it, your role and the question you write. We use them to send the calendar invite, reminders and the recording, and to prepare the session. For joint webinars, the co-host (named on the registration page) sees the registrations too. The legal basis is your consent (GDPR art. 6(1)(a)). To measure our ads, we tell Meta that a registration happened, along with your email address and phone number in hashed (one-way encoded) form, your IP address and browser type, and the ad click id from the link you followed. We set no Meta pixel or cookie on the site.</li>
              <li><strong>Instagram and Facebook messages.</strong> When you comment on one of our posts or write to us on Instagram or Facebook, we receive your profile name, what you write and, if you give it, your email address. These conversations run through ManyChat, a messaging tool connected to our Instagram and Facebook accounts; Meta also processes them under its own terms. We use them to send you what you asked for and to reply. The legal basis is your request and your consent (GDPR art. 6(1)(a) and (b)). What you asked for is sent whether or not you give an email address.</li>
              <li><strong>Short email series after a message.</strong> If you give your email address in a message and confirm it from the email we then send you (double opt-in), you get 5 short emails over about two weeks, then they stop. The series stops earlier if you book a call, reply to an email or unsubscribe. We keep your email address, the keyword and topic you chose, the channel (Instagram or Facebook), the time and wording of your consent, and which email you are on. The legal basis is your consent (GDPR art. 6(1)(a)), which you can withdraw at any time with the unsubscribe link. After the series we send nothing more unless you subscribe to our updates separately.</li>
              <li><strong>Email updates.</strong> We send occasional emails (event invitations, reminders and updates) to people who subscribed or registered, and to people we have worked with or been in touch with before (our legitimate interest, GDPR art. 6(1)(f)). Every email has a one-click unsubscribe link and a link to manage your preferences. Our emails record whether you opened them and which links you clicked, linked to your email address, so we can see what is useful and follow up with people who showed interest. You can object to this at any time by unsubscribing or writing to us, and blocking images in your mail app stops the open tracking.</li>
              <li><strong>Site statistics.</strong> We use Umami, a cookieless analytics tool that we host on our own server in the EU. It counts visits and actions (such as booking clicks) without identifying you or storing anything on your device, and it respects Do Not Track.</li>
            </ul>
          </section>
          <section>
            <h2>Where it goes</h2>
            <p>The website does not store briefs in a database. A brief is sent by email to our inbox, hosted by Google Workspace. Webinar registrations and deal checks are kept in our Google Workspace (Sheets and Calendar). Our mailing list, including the email series, runs on Listmonk, open-source software we host on our own server in the EU, and is sent through Google Workspace. Messages from Instagram and Facebook are held in ManyChat and Meta. ManyChat, Inc. is based in the United States; it is certified under the EU-U.S. Data Privacy Framework, and its data processing terms also include the EU Standard Contractual Clauses. We share your data only with people who need it to answer you or run the event, and never sell it.</p>
          </section>
          <section>
            <h2>How long we keep it</h2>
            <p>We keep a brief and our correspondence for up to 24 months after our last contact, unless it becomes part of an engagement, in which case the contract’s retention rules apply. Mailing-list data stays until you unsubscribe; after that we keep only your address on a do-not-email list, so we don’t write to you again by mistake. Open and click records are deleted after 24 months. Instagram and Facebook conversations are deleted from ManyChat 12 months after the last message; an email address you gave there stays on our mailing list under the rules above, until you unsubscribe.</p>
          </section>
          <section>
            <h2>Your rights</h2>
            <p>You can ask to access, correct, delete or export your data, object to its use, or withdraw consent at any time by writing to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. You can also complain to the Portuguese data protection authority, the CNPD (<a href="https://www.cnpd.pt" rel="noopener">cnpd.pt</a>).</p>
          </section>
        </div>
      </section>
    </>
  );
}
