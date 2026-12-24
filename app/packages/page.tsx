import siteData from "@/util/site-data.json";
import Link from "next/link";
import Listing from "@/components/listing/listing";
import styles from "@/components/listing/listing.module.css";
import { listing, packages as plans } from "@/util/packages-data.json";

export default function PackagesPage() {
  return (
    <Listing
      section={siteData.navigation.packagesDropdown}
      {...listing}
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
              <span className={styles.action}>{listing.action}</span>
            </div>
          </Link>
        ))}
      </div>
    </Listing>
  );
}
