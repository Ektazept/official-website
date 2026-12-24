import Link from "next/link";
import styles from "@/components/listing/listing.module.css";
import ServiceIcon from "@/components/service-icon/service-icon";
import { services, listing } from "@/util/services-data.json";

export default function ServiceGrid({ heading: Heading }: { heading: "h2" | "h3" }) {
  return (
    <div className={styles.grid} id="services-overview">
      {services.map((service) => (
        <Link key={service.slug} href={`/services/${service.slug}`} className={styles.card}>
          <div className={styles.icon} aria-hidden="true">
            <ServiceIcon name={service.icon} size={30} />
          </div>
          <Heading>{service.title}</Heading>
          <p>{service.shortDescription}</p>
          <span className={styles.action}>{listing.action}</span>
        </Link>
      ))}
    </div>
  );
}
