'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import AppWrapper from '@/app/app';
import servicesData from '@/util/services-data.json';
import RevealObserver from '@/components/reveal/reveal';
import './service.css';

export default function ServicePage() {
  const params = useParams();
  const slug = params.slug as string;

  const service = servicesData.services.find(s => s.slug === slug);

  if (!service) {
    return (
      <AppWrapper>
        <section className="service-section">
          <div className="wrap">
            <div className="error-container">
              <h1>Service Not Found</h1>
              <p>Sorry, we couldn't find the service you're looking for.</p>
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

      <section className="service-section">
        <div className="wrap">
          {/* Hero Section */}
          <div className="service-hero">
            <div className="hero-icon">{service.icon}</div>
            <h1 className="reveal">{service.title}</h1>
            <p className="lead reveal">{service.fullDescription}</p>
          </div>

          {/* Two Column Section */}
          <div className="service-content">
            {/* Features */}
            <div className="content-column">
              <h2>What's Included</h2>
              <div className="features-list">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="feature-item reveal">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">{feature}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="content-column">
              <h2>How This Helps</h2>
              <div className="benefits-list">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="benefit-item reveal">
                    <div className="benefit-icon">★</div>
                    <div className="benefit-text">{benefit}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="service-cta">
            <h2>Let's Get Started</h2>
            <p>Tell us about your needs. We'll help you build a solution that works.</p>
            <Link href="/contact" className="button button-primary reveal">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </AppWrapper>
  );
}
