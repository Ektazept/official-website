import Link from "next/link";
import { notFound } from "next/navigation";
import Detail, { Checklist } from "@/components/listing/detail";
import styles from "@/components/listing/detail.module.css";
import shared from "@/components/listing/listing.module.css";
import { packages as plans } from "@/util/packages-data.json";

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plan = plans.find((item) => item.slug === slug);
  if (!plan) notFound();

  const contact = `/contact?package=${slug}`;
  return (
    <Detail
      section="Packages"
      label={`Package ${plan.id} · ${plan.tagline}`}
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
      question={`Ready to discuss ${plan.name}?`}
      related={
        <section className={styles.related}>
          <h2>Other packages</h2>
          <div className={shared.grid}>
            {plans.filter((item) => item.slug !== slug).map((item) => (
              <Link key={item.slug} className={shared.card} href={`/packages/${item.slug}`}>
                <span className={shared.tagline}>{item.id} / {item.tagline}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className={shared.action}>View package</span>
              </Link>
            ))}
          </div>
        </section>
      }
    >
      <section className={styles.overview}>
        <h2>Package overview</h2>
        <p>{plan.overview}</p>
        <p><strong>Ideal for</strong> · {plan.idealFor}</p>
      </section>
      <Checklist title="Features" items={plan.highlights} />
      <Checklist title="What you receive" items={plan.deliverables} />
      <Checklist title="Benefits" items={plan.benefits} />
      <Checklist title="Who it’s for" items={plan.useCases} />
    </Detail>
  );
}
