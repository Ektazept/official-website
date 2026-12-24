import Link from "next/link";
import Listing from "@/components/listing/listing";
import styles from "@/components/listing/listing.module.css";
import { packages as plans } from "@/util/packages-data.json";

export default function PackagesPage() {
  return (
    <Listing
      section="Packages"
      label="Website & platform development"
      intro="Compare what’s included in a personal portfolio, a single-product site, an online store or a custom enterprise platform."
      question="Need help choosing a package?"
    >
      <div className={styles.plans}>
        {plans.map((plan) => (
          <Link key={plan.slug} href={`/packages/${plan.slug}`} className={styles.card}>
            <div className={styles.tagline}>{plan.id}　/　{plan.tagline}</div>
            <h2>{plan.name}</h2>
            <p>{plan.description}</p>
            <ul>
              {plan.highlights.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className={styles.price}>
              <strong>{plan.pricing.label}</strong>
              <span className={styles.action}>View package</span>
            </div>
          </Link>
        ))}
      </div>
    </Listing>
  );
}
