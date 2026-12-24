import ServiceGrid from "@/components/listing/service-grid";
import Listing from "@/components/listing/listing";
import styles from "@/components/listing/listing.module.css";

export default function ServicesPage() {
  return (
    <Listing
      section="Services"
      label="What we do"
      intro="We manage the systems your team relies on and build the websites, software and cloud platforms your business needs."
      question="What can we help you build or manage?"
    >
      <ServiceGrid heading="h2" />
      <section className={styles.process}>
        <h2>How we build software</h2>
        <ol>
          <li><strong>Discovery & planning</strong>We identify your users, agree on priorities and define the project scope.</li>
          <li><strong>Design & development</strong>We map the user experience, build the software and connect it to your systems.</li>
          <li><strong>Testing & support</strong>We test performance, deploy the product and maintain it after launch.</li>
        </ol>
      </section>
    </Listing>
  );
}
