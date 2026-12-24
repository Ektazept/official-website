import siteData from "@/util/site-data.json";
import Link from "next/link";
import Listing from "@/components/listing/listing";
import styles from "@/components/listing/listing.module.css";
import { listing, products } from "@/util/products-data.json";

import ProductIcon from "@/components/listing/product-icon";

export default function ProductsPage() {
  return (
    <Listing
      section={siteData.navigation.productsDropdown}
      {...listing}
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
            <span className={styles.action}>{listing.action}</span>
          </Link>
        ))}
      </div>
    </Listing>
  );
}
