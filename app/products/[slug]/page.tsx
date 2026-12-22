'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import AppWrapper from '@/app/app';
import productsData from '@/util/products-data.json';
import RevealObserver from '@/components/reveal/reveal';
import './product.css';

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;

  const product = productsData.products.find(p => p.slug === slug);

  if (!product) {
    return (
      <AppWrapper>
        <section className="product-section">
          <div className="wrap">
            <div className="error-container">
              <h1>Product Not Found</h1>
              <p>Sorry, we couldn't find the product you're looking for.</p>
              <Link href="/" className="button">Back to Home</Link>
            </div>
          </div>
        </section>
      </AppWrapper>
    );
  }

  return (
    <AppWrapper>
      <RevealObserver />

      <section className="product-section">
        <div className="wrap">
          {/* Hero Section */}
          <div className="product-hero">
            <div className="hero-icon">{product.icon}</div>
            <h1 className="reveal">{product.title}</h1>
            <div className="product-badges">
              <div className="category-badge">{product.category}</div>
              {product.status && <div className="status-badge">{product.status}</div>}
            </div>
            <p className="lead reveal">{product.fullDescription}</p>
          </div>

          {/* Two Column Section */}
          <div className="product-content">
            {/* Features */}
            <div className="content-column">
              <h2>Features</h2>
              <div className="features-list">
                {product.features.map((feature, idx) => (
                  <div key={idx} className="feature-item reveal">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">{feature}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="content-column">
              <h2>Technologies</h2>
              <div className="tech-stack">
                {product.technologies.map((tech, idx) => (
                  <div key={idx} className="tech-tag reveal">
                    {tech}
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="product-buttons">
                {product.external ? (
                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-primary reveal"
                  >
                    View Project ↗
                  </a>
                ) : (
                  <Link href={product.link} className="button button-primary reveal">
                    View Product
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="product-cta">
            <h2>Interested in This Technology?</h2>
            <p>We can help you build something similar or customize it for your needs.</p>
            <Link href="/contact" className="button button-secondary reveal">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </AppWrapper>
  );
}
