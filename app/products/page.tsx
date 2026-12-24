import Link from "next/link";
import Listing from "@/components/listing/listing";
import styles from "@/components/listing/listing.module.css";
import { products } from "@/util/products-data.json";

import ProductIcon from "@/components/listing/product-icon";

export default function ProductsPage() {
  return (
    <Listing
      section="Products"
      label="Built by Ektazept"
      intro="Explore our apps, open-source projects and developer tools, from live race updates to public data for Sri Lanka."
      question="Have a product idea of your own?"
    >
      <div className={styles.grid}>
        {products.map((product) => (
          <Link key={product.slug} href={`/products/${product.slug}`} className={styles.card}>
            <div className={styles.art} aria-hidden="true">
              <ProductIcon slug={product.slug} />
            </div>
            <div className={styles.meta}>{product.category}<span>{product.status}</span></div>
            <h2>{product.title}</h2>
            <p>{product.shortDescription}</p>
            <span className={styles.action}>View product</span>
          </Link>
        ))}
      </div>
    </Listing>
  );
}
