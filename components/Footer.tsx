"use client";

import { useRef, useState } from "react";
import data from "@/util/data.json";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import { useToast } from "./ToastProvider";
import styles from "./Footer.module.css";

const { organization: org } = data;

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    const val = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      toast("That email doesn\u2019t look quite right \u2014 try again.", "err");
      const el = inputRef.current;
      if (el) {
        el.classList.add(styles.shake);
        setTimeout(() => el.classList.remove(styles.shake), 450);
      }
      return;
    }
    toast("You\u2019re on the list. Welcome to the ecosystem.");
    setEmail("");
  }

  return (
    <footer className={styles.footer}>
      <div className="container">

        {/* ── Main grid ── */}
        <div className={styles.grid}>

          {/* Brand */}
          <div className={styles.brand}>
            <Logo variant="light" height={26} />
            <p className={styles.brandDesc}>{org.description}</p>
            <SocialLinks social={org.social} variant="light" />
          </div>

          {/* Company */}
          <div className={styles.col}>
            <h4 className={styles.colHead}>COMPANY</h4>
            <ul>
              {data.footerCompany.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={
                      l.toast
                        ? (e) => { e.preventDefault(); toast(l.toast!); }
                        : undefined
                    }
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className={styles.col}>
            <h4 className={styles.colHead}>RESOURCES</h4>
            <ul>
              {data.footerResources.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={
                      l.toast
                        ? (e) => { e.preventDefault(); toast(l.toast!); }
                        : undefined
                    }
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* ── Newsletter band ── */}
        <div className={styles.newsletter}>
          <div className={styles.nlInfo}>
            <span className={styles.nlTitle}>{org.newsletterTitle}</span>
            <span className={styles.nlSub}>{org.newsletterSub}</span>
          </div>
          <form className={styles.nlForm} onSubmit={handleSubscribe} noValidate>
            <input
              ref={inputRef}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              aria-label="Email address"
              autoComplete="email"
              inputMode="email"
            />
            <button className="btn btn-primary" type="submit">
              Subscribe
            </button>
          </form>
        </div>

        {/* ── Bottom bar ── */}
        <div className={`${styles.bottom} mono`}>
          <span>{org.copyright}</span>
          <span className={styles.status}>
            <span className="pulse-dot" />
            ALL SYSTEMS OPERATIONAL
          </span>
        </div>

      </div>
    </footer>
  );
}
