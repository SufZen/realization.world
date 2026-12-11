import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Lines } from "@/components/lines";
import { SectionHeading } from "@/components/section-heading";
import styles from "@/components/services/services.module.css";
import { engines, ventures } from "@/content/engines";

const tones = ["door--brand", "door--dark", styles.doorLight];

/** Homepage: the three engines (brand architecture, 11.12.2026). Replaces the pillar doors. */
export function Engines() {
  return (
    <section className="section" id="engines">
      <div className="container-wide">
        <SectionHeading eyebrow={engines.eyebrow} title={engines.title} intro={engines.intro} align="split" />
      </div>
      <div className="doors" aria-label="Three engines">
        <div className={`container-wide doors__grid ${styles.doors3}`}>
          {engines.items.map(({ name, title, text, link }, index) => (
            <article className={`door ${tones[index]}`} key={name}>
              <p className="eyebrow">0{index + 1}</p>
              <h2>{name}</h2>
              <p><strong><Lines text={title} /></strong></p>
              <p>{text}</p>
              <ul className="door__links">
                <li>
                  <Link href={link.href}><span>{link.label}</span><ArrowUpRight aria-hidden="true" size={18} /></Link>
                </li>
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Homepage: the ventures, each marked "A Realization venture" (brand-architecture §4). */
export function Ventures() {
  return (
    <section className="section surface-muted" id="ventures">
      <div className="container-wide">
        <SectionHeading eyebrow={ventures.eyebrow} title={ventures.title} />
        <div className="audience-grid">
          {ventures.items.map(({ name, text, link }) => (
            <article className="audience-card" key={name}>
              <p className="eyebrow">{ventures.tag}</p>
              <h3>{name}</h3>
              <p>{text}</p>
              {link ? (
                link.external ? (
                  <a href={link.href} target="_blank" rel="noopener">{link.label}</a>
                ) : (
                  <Link href={link.href}>{link.label}</Link>
                )
              ) : (
                <span aria-hidden="true" />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
