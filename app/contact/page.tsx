'use client';

import { useState } from 'react';
import AppWrapper from '../app';
import contactData from '@/util/contact-data.json';
import NetworkBackground from '@/components/network-background/network-background';
import './contact.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleWhatsApp = () => {
    const phoneNumber = contactData.phoneNumber;
    const message = contactData.whatsappMessage || 'Hello, I would like to get in touch with you.';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  const handleEmail = () => {
    const email = contactData.email;
    window.location.href = `mailto:${email}`;
  };

  return (
    <AppWrapper>
      <main className="contact-page">
        {/* Hero Section */}
        <section className="contact-hero">
          <NetworkBackground
            id="contact-hero-network"
            color={0x1688ff}
            backgroundColor={0xf8fafc}
            points={9}
            maxDistance={21}
            spacing={18}
          />
          
          <div className="contact-hero-content">
            <h1>Get In Touch</h1>
            <p>We'd love to hear from you. Reach out to us through any of these channels.</p>
          </div>
        </section>

        {/* Contact Methods Grid */}
        <section className="contact-methods-section">
          <div className="contact-methods-container">
            {contactData.pageData?.contactMethods?.map((method: any, index: number) => (
              <div key={index} className="contact-method-card">
                <div className={`contact-method-icon ${method.icon}`}>
                  {method.icon === 'email' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  )}
                  {method.icon === 'whatsapp' && (
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a5.505 5.505 0 0 0-5.487 5.516c0 1.52.472 2.938 1.368 4.13l-.713 2.606 2.676-.701a5.5 5.5 0 0 0 4.156 1.746h.004c3.039 0 5.515-2.473 5.515-5.516 0-1.475-.572-2.86-1.61-3.901a5.509 5.509 0 0 0-3.905-1.615M6.75 12.75m11.504-.75A11.25 11.25 0 1 1 12 .75a11.254 11.254 0 0 1 11.25 11.25" />
                    </svg>
                  )}
                  {method.icon === 'linkedin' && (
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.814 0-9.752h3.554v1.375c.427-.659 1.191-1.593 2.897-1.593 2.117 0 3.704 1.385 3.704 4.362v5.608zM5.337 9.433c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.958-1.71 1.187 0 1.914.759 1.939 1.71 0 .951-.752 1.71-1.982 1.71zm1.581 11.019H3.656V9.681h3.262v10.771zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                    </svg>
                  )}
                </div>
                <h3>{method.title}</h3>
                <p>{method.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="contact-form-section">
          <div className="form-container">
            <h2>Send us a message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a subject</option>
                  {contactData.pageData?.form?.subjectOptions?.map((option: string, idx: number) => (
                    <option key={idx} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={contactData.pageData?.form?.placeholderMessage}
                  rows={6}
                  required
                />
              </div>

              <button type="submit" className="submit-btn">
                Send Message
              </button>

              {submitted && <div className="success-message">Message sent successfully!</div>}
            </form>
          </div>
        </section>

        {/* Quick Contact Options */}
        <section className="quick-contact-section">
          <h2>Quick Contact</h2>
          <div className="quick-contact-options">
            <button className="quick-contact-btn email-btn" onClick={handleEmail}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>Email Us</span>
            </button>

            <button className="quick-contact-btn whatsapp-btn" onClick={handleWhatsApp}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a5.505 5.505 0 0 0-5.487 5.516c0 1.52.472 2.938 1.368 4.13l-.713 2.606 2.676-.701a5.5 5.5 0 0 0 4.156 1.746h.004c3.039 0 5.515-2.473 5.515-5.516 0-1.475-.572-2.86-1.61-3.901a5.509 5.509 0 0 0-3.905-1.615M6.75 12.75m11.504-.75A11.25 11.25 0 1 1 12 .75a11.254 11.254 0 0 1 11.25 11.25" />
              </svg>
              <span>WhatsApp</span>
            </button>
          </div>
        </section>
      </main>
    </AppWrapper>
  );
}
