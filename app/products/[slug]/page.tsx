import { notFound } from "next/navigation";
import Detail, { Checklist } from "@/components/listing/detail";
import ProductIcon from "@/components/listing/product-icon";
import styles from "@/components/listing/detail.module.css";
import { products } from "@/util/products-data.json";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <Detail
      section="Products"
      label={`${product.category} · ${product.status}`}
      title={product.title}
      description={product.fullDescription}
      icon={<ProductIcon slug={slug} />}
      action={product.link &&
        <a className="button" href={product.link.href} target="_blank" rel="noopener noreferrer">
          {product.link.label} ↗
        </a>
      }
      question="Interested in building a similar product?"
    >
      <Checklist title="Key features" items={product.features} />
      <section>
        <h2>Technologies</h2>
        <ul className={styles.tags}>
          {product.technologies.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
      </section>
    </Detail>
  );
}
