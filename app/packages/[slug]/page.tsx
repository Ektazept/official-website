import siteData from "@/util/site-data.json";
import Link from "next/link";
import { notFound } from "next/navigation";
import Detail, { Checklist } from "@/components/listing/detail";
import styles from "@/components/listing/detail.module.css";
import shared from "@/components/listing/listing.module.css";
import { listing, detail, packages as plans } from "@/util/packages-data.json";

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plan = plans.find((item) => item.slug === slug);
  if (!plan) notFound();

  const contact = `${siteData.ui.contactHref}?package=${slug}`;
  return (
    <Detail
      section={siteData.navigation.packagesDropdown}
      label={`${detail.label} ${plan.id} · ${plan.tagline}`}
      title={plan.name}
      description={plan.description}
      aside={
        <aside className={styles.quote}>
          <h2>{plan.pricing.label}</h2>
          <p>{plan.pricing.description}</p>
          <Link className="button" href={contact}>{plan.cta} →</Link>
        </aside>
      }
      contact={contact}
      question={detail.question.replace("{name}", plan.name)}
      related={
        <section className={styles.related}>
          <h2>{detail.related}</h2>
          <div className={shared.grid}>
            {plans.filter((item) => item.slug !== slug).map((item) => (
              <Link key={item.slug} className={shared.card} href={`/packages/${item.slug}`}>
                <span className={shared.tagline}>{item.id} / {item.tagline}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className={shared.action}>{listing.action}</span>
              </Link>
            ))}
          </div>
        </section>
      }
    >
      <section className={styles.overview}>
        <h2>{detail.overview}</h2>
        <p>{plan.overview}</p>
        <p><strong>{detail.idealFor}</strong> · {plan.idealFor}</p>
      </section>
      <Checklist title={detail.features} items={plan.highlights} />
      <Checklist title={detail.deliverables} items={plan.deliverables} />
      <Checklist title={detail.benefits} items={plan.benefits} />
      <Checklist title={detail.useCases} items={plan.useCases} />
    </Detail>
  );
}
