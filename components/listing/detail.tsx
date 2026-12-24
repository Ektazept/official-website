import Link from "next/link";
import AppWrapper from "@/app/app";
import NetworkBackground from "@/components/network-background/network-background";
import shared from "./listing.module.css";
import styles from "./detail.module.css";

type DetailProps = {
  section: "Services" | "Products" | "Packages";
  title: string;
  label: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
  question: string;
  contact?: string;
  related?: React.ReactNode;
};

export default function Detail({
  section, title, label, description, icon, action, aside, children,
  question, contact = "/contact", related,
}: DetailProps) {
  const category = section.toLowerCase();
  return (
    <AppWrapper>
      <article className={shared.page}>
        <div className={shared.network}>
          <NetworkBackground id={category + "-detail-network"} />
        </div>
        <div className="wrap">
          <Link href={`/${category}`} className={styles.back}>← All {category}</Link>
          <header className={styles.hero}>
            <div>
              <div className="eyebrow">{label}</div>
              <h1>{title}</h1>
              <p>{description}</p>
              {action}
            </div>
            {icon && <div className={styles.art} aria-hidden="true">{icon}</div>}
            {aside}
          </header>
          <div className={styles.panels}>{children}</div>
          <section className={shared.contact}>
            <h2>{question}</h2>
            <Link href={contact} className="button">Get in touch →</Link>
          </section>
          {related}
        </div>
      </article>
    </AppWrapper>
  );
}

export function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2>{title}</h2>
      <ul className={styles.checklist}>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
