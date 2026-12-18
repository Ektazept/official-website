'use client';

import Link from 'next/link';
import AppWrapper from '@/app/app';
import servicesData from '@/util/services-data.json';
import RevealObserver from '@/components/reveal/reveal';
import './services.css';

export default function ServicesPage() {
  return (
    <AppWrapper>
      <RevealObserver />

      <section className="services-section">
        <div className="wrap">
          {/* Page Header */}
          <div className="services-header reveal">
            <h1>Our Services</h1>
            <p className="lead">
              We partner with businesses to build, secure, and optimize their digital infrastructure. 
              From day-to-day IT support to custom software solutions, we're here to help you succeed.
            </p>
          </div>

          {/* Services Grid */}
          <div className="services-grid">
            {servicesData.services.map((service, idx) => (
              <Link
                key={idx}
                href={`/services/${service.slug}`}
                className="service-card reveal"
              >
                <div className="card-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p className="card-description">{service.shortDescription}</p>
                
                <div className="card-features">
                  {service.features.slice(0, 3).map((feature, i) => (
                    <span key={i} className="feature-tag">{feature}</span>
                  ))}
                </div>
                
                <div className="card-cta">
                  Learn more →
                </div>
              </Link>
            ))}
          </div>

          {/* CTA Section */}
          <div className="services-cta reveal">
            <h2>Ready to Get Started?</h2>
            <p>Tell us about your needs. We'll help you find the right solution.</p>
            <Link href="/contact" className="button button-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </AppWrapper>
  );
}
