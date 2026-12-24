import siteData from "@/util/site-data.json";
import { listing } from "@/util/services-data.json";
import ServiceGrid from "@/components/listing/service-grid";
import Listing from "@/components/listing/listing";
import styles from "@/components/listing/listing.module.css";

export default function ServicesPage() {
  return (
    <Listing
      section={siteData.navigation.servicesDropdown}
      {...listing}
    >
      <ServiceGrid heading="h2" />
      <section className={styles.process}>
        <h2>{listing.processTitle}</h2>
        <ol>
          {listing.steps.map((step) => (
            <li key={step.title}><strong>{step.title}</strong>{step.description}</li>
          ))}
        </ol>
      </section>
    </Listing>
  );
}
