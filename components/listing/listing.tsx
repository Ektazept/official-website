import siteData from "@/util/site-data.json";
import Link from "next/link";
import AppWrapper from "@/app/app";
import NetworkBackground from "@/components/network-background/network-background";
import styles from "./listing.module.css";

type ListingProps = {
  section: { label: string; mainHref: string };
  label: string;
  intro: string;
  question: string;
  children: React.ReactNode;
};

export default function Listing({ section, label, intro, question, children }: ListingProps) {
  return (
    <AppWrapper>
      <div className={styles.page}>
        <div className={styles.network}>
          <NetworkBackground id={section.mainHref.slice(1) + "-network"} />
        </div>
        <div className="wrap">
          <header className={styles.intro}>
            <div className="eyebrow">{label}</div>
            <h1>{siteData.ui.headingPrefix} <span>{section.label}</span></h1>
            <p>{intro}</p>
          </header>
          {children}
          <section className={styles.contact}>
            <h2>{question}</h2>
            <Link className="button" href={siteData.ui.contactHref}>{siteData.ui.contact} →</Link>
          </section>
        </div>
      </div>
    </AppWrapper>
  );
}
