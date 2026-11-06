"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import data from "@/util/data.json";
import SocialLinks from "./SocialLinks";
import styles from "./Team.module.css";

export default function Team() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const rafRef = useRef<number | null>(null);

  function toggle(i: number, article: HTMLElement) {
    const next = openIdx === i ? null : i;

    // ── Measure everything BEFORE state change (DOM still reflects old state) ──

    // Height the new row's content will ADD when it opens
    const newBodyIn = article.querySelector<HTMLElement>(`.${styles.teamBodyIn}`);
    const expandedExtra = newBodyIn ? newBodyIn.scrollHeight : 0;

    // If another row is currently open, find it and measure how much height
    // it will LOSE when it closes — so we can compensate the scroll target.
    let collapsingLoss = 0;
    if (openIdx !== null && openIdx !== i) {
      const teamList = article.closest(`.${styles.teamList}`);
      const openArticle = teamList?.querySelectorAll("article")[openIdx];
      if (openArticle) {
        const openBodyIn = openArticle.querySelector<HTMLElement>(`.${styles.teamBodyIn}`);
        collapsingLoss = openBodyIn ? openBodyIn.scrollHeight : 0;
      }
    }

    // Snapshot the target article's position right now (pre-render)
    const rect = article.getBoundingClientRect();
    const articlePageTop = rect.top + window.scrollY;

    setOpenIdx(next);

    if (next === null) return;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      // Final height of the newly-opened row
      const finalHeight = rect.height + expandedExtra;

      // If the collapsing row is ABOVE the target, the target will shift up
      // by exactly the amount the collapsing row shrinks.
      let shift = 0;
      if (openIdx !== null && openIdx !== i) {
        const teamList = article.closest(`.${styles.teamList}`);
        const openArticle = teamList?.querySelectorAll("article")[openIdx];
        if (openArticle) {
          const openRect = openArticle.getBoundingClientRect();
          // only compensate if the previously-open row is above our target
          if (openRect.top < rect.top) {
            shift = -collapsingLoss;
          }
        }
      }

      const targetCenter = articlePageTop + shift + finalHeight / 2;
      const scrollTarget = targetCenter - window.innerHeight / 2;

      window.scrollTo({ top: scrollTarget, behavior: "smooth" });
      rafRef.current = null;
    });
  }

  return (
    <section className={styles.team} id="team">
      <div className="container">
        <div className="sec-head split" data-reveal>
          <div>
            <p className="eyebrow" style={{ color: "var(--purple-soft)" }}>
              <span className="eb-dot" />
              Lead developers
            </p>
            <h2>
              The people behind<br />the convergence.
            </h2>
          </div>
          <p className="sec-lede">
            A small, senior team with one shared obsession: making software feel
            like it was always one thing. Tap a row to meet them.
          </p>
        </div>

        <div className={styles.teamList} data-reveal>
          {data.members.map((m, i) => (
            <article
              key={m.id}
              className={`${styles.teamItem}${openIdx === i ? " " + styles.open : ""}`}
            >
              <button
                className={styles.teamHead}
                aria-expanded={openIdx === i}
                onClick={(e) => toggle(i, e.currentTarget.closest("article") as HTMLElement)}
              >
                <span className={`${styles.tIdx} mono`}>
                  {String(m.id).padStart(2, "0")}
                </span>
                <Image
                  className={styles.tImg}
                  src={`/members/img/${m.seed}.jpeg`}
                  alt={`Portrait of ${m.name}`}
                  width={64}
                  height={64}
                  loading="lazy"
                />
                <span>
                  <span className={styles.tName}>{m.name}</span>
                  <span className={styles.tRole}>{m.role}</span>
                </span>
                <span className={`${styles.tTags} mono`}>{m.tags}</span>
                <span className={styles.tPlus}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>

              <div className={styles.teamBody}>
                <div className={styles.teamBodyIn}>
                  <p className={styles.tBio}>{m.bio}</p>
                  <div className={styles.tSocial}>
                    <SocialLinks social={m.social} variant="light" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
