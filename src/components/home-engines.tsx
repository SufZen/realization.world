import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { Lines } from "@/components/lines";
import { engines, ventures } from "@/content/engines";
import s from "./home-engines.module.css";

function Go({ href, label, external }: { href: string; label: string; external?: boolean }) {
  const inner = (
    <>
      <span>{label}</span>
      <ArrowUpRight aria-hidden="true" size={18} />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener">{inner}</a>
  ) : (
    <Link href={href}>{inner}</Link>
  );
}

/** Homepage: three ways in, one per reader (brand architecture, 11.12.2026). Replaces the pillar doors. */
export function Engines() {
  return (
    <section className="section" id="engines">
      <div className="container-wide">
        <SectionHeading eyebrow={engines.eyebrow} title={engines.title} intro={engines.intro} align="split" />
        <div className={s.paths}>
          {engines.items.map(({ engine, reader, text, image, cta }) => (
            <article className={s.path} key={engine}>
              <div className={s.media}>
                <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1000px) 100vw, 33vw" />
              </div>
              <div className={s.body}>
                <p className={s.kicker}>{engine}</p>
                <h3 className={s.reader}><Lines text={reader} /></h3>
                <p className={s.text}>{text}</p>
                <div className={s.cta}><Go {...cta} /></div>
              </div>
            </article>
          ))}
        </div>
        <div className="button-row"><Link className="button button--dark" href="/work">See all the work</Link></div>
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
        <div className={s.ventures}>
          {ventures.items.map(({ name, logo, showName, text, link }) => (
            <article className={s.venture} key={name}>
              <div className={s.logo}>
                {logo && <Image src={logo.src} alt={showName ? "" : name} width={logo.width} height={logo.height} />}
                {(!logo || showName) && <span className={s.wordmark}>{name}</span>}
              </div>
              <p className={s.tag}>{ventures.tag}</p>
              <p className={s.vtext}>{text}</p>
              {link &&
                (link.external ? (
                  <a className={s.vlink} href={link.href} target="_blank" rel="noopener">{link.label}</a>
                ) : (
                  <Link className={s.vlink} href={link.href}>{link.label}</Link>
                ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
