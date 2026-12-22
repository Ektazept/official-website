'use client';

import Link from 'next/link';
import AppWrapper from '@/app/app';
import productsData from '@/util/products-data.json';
import RevealObserver from '@/components/reveal/reveal';
import './products.css';

export default function ProductsPage() {
  return (
    <AppWrapper>
      <RevealObserver />

      <section className="products-section">
        <div className="wrap">
          {/* Page Header */}
          <div className="products-header reveal">
            <h1>Our Products</h1>
            <p className="lead">
              A collection of tools and platforms we've built to solve real problems. 
              From freelance marketplaces to open-source data projects.
            </p>
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {productsData.products.map((product, idx) => (
              <Link
                key={idx}
                href={`/products/${product.slug}`}
                className="product-card reveal"
              >
                <div className="product-header-row">
                  <div className="product-icon">{product.icon}</div>
                  <div className="product-badges">
                    <span className="category-badge">{product.category}</span>
                    {product.status && <span className="status-badge">{product.status}</span>}
                  </div>
                </div>

                <h3>{product.title}</h3>
                <p className="card-description">{product.shortDescription}</p>

                <div className="product-features">
                  {product.features.slice(0, 2).map((feature, i) => (
                    <span key={i} className="feature-item">• {feature}</span>
                  ))}
                </div>

                <div className="product-cta">
                  Explore →
                </div>
              </Link>
            ))}
          </div>

          {/* CTA Section */}
          <div className="products-cta reveal">
            <h2>Interested in Building Something Together?</h2>
            <p>We'd love to help you create or customize a product tailored to your needs.</p>
            <Link href="/contact" className="button button-secondary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </AppWrapper>
  );
}
