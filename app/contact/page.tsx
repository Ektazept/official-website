'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import AppWrapper from '../app';
import contactData from '@/util/contact-data.json';
import NetworkBackground from '@/components/network-background/network-background';
import ContactIcon from '@/components/contact-icon';
import { packages as plans } from '@/util/packages-data.json';
import './contact.css';

function ContactFormContent() {
  const searchParams = useSearchParams();
  const packageParam = searchParams?.get('package');

  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const plan = plans.find(item => item.slug === packageParam);
  const [selectedSubject, setSelectedSubject] = useState(plan ? 'package-inquiry' : '');
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const subject = contactData.pageData.form.subjects.find(item => item.id === selectedSubject);
  const template = plan && selectedSubject === 'package-inquiry'
    ? contactData.feedback.packageDraft.replace('{name}', plan.name)
    : subject?.draft ?? '';
  const description = drafts[selectedSubject] ?? drafts[''] ?? template;
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!visitorName.trim()) {
      setError(contactData.feedback.missingName);
      return;
    }
    if (!visitorEmail.trim()) {
      setError(contactData.feedback.missingEmail);
      return;
    }
    if (!selectedSubject) {
      setError(contactData.feedback.missingSubject);
      return;
    }
    if (!description.trim()) {
      setError(contactData.feedback.missingMessage);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: visitorName,
          email: visitorEmail,
          subject: selectedSubject,
          message: description,
        }),
      });

      if (!response.ok) {
        setError(contactData.pageData.form.errorMessage);
        return;
      }

      setSubmitted(true);
      setVisitorName('');
      setVisitorEmail('');
      setSelectedSubject('');
      setDrafts({});
    } catch {
      setError(contactData.pageData.form.errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppWrapper>

      {/* Full Page Network Background */}
      <NetworkBackground
        id="contact-page-network"
        color={0x1688ff}
        backgroundColor={0xf8fafc}
        points={9}
        maxDistance={21}
        spacing={18}
      />

      {/* Main Contact Section - Single Panel with 2 Columns */}
      <section className="contact-section">
        <div className="wrap">
          <div className="contact-panel">
            {/* Left Column: Hero + Contact Cards */}
            <div className="contact-left">
              <div className="contact-intro-box">
                <div className="eyebrow">{contactData.pageData.eyebrow}</div>
                <h1>{contactData.pageData.heading}</h1>
                <p className="contact-intro">{contactData.pageData.description}</p>
              </div>

              <div className="contact-cards-stack">
                {/* Render all contact cards dynamically */}
                {contactData.contactOptions.map((option) => {
                  let href = option.href;

                  // Handle WhatsApp special case
                  if (option.id === 'whatsapp') {
                    href = `https://wa.me/${option.phoneNumber}`;
                  }

                  return (
                    <a
                      key={option.id}
                      href={href}
                      className="contact-card"
                      target={option.type === 'social' || option.id === 'whatsapp' ? '_blank' : undefined}
                      rel="noopener noreferrer"
                    >
                      <div className="contact-card-icon"><ContactIcon name={option.id} /></div>
                      <div className="card-content">
                        <strong>{option.title}</strong>
                        <p className="card-detail">{option.description}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Message Form */}
            <div className="contact-right">
              <div className="message-form-card">
                <div className="form-header">
                  <h2>{contactData.pageData.form.heading}</h2>
                  <p>{contactData.pageData.form.subheading}</p>
                </div>

                <form onSubmit={handleSubmit} className="message-form">
                  {/* Name Field */}
                  <div className="form-group">
                    <label htmlFor="visitorName">
                      {contactData.feedback.name}
                      <span className="required" aria-label={contactData.feedback.required}>*</span>
                    </label>
                    <input
                      id="visitorName"
                      autoComplete="name"
                      maxLength={100}
                      type="text"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder={contactData.feedback.namePlaceholder}
                      required
                      disabled={submitted || loading}
                    />
                  </div>

                  {/* Email/Contact Field */}
                  <div className="form-group">
                    <label htmlFor="visitorEmail">
                      {contactData.pageData.form.emailLabel}
                      <span className="required" aria-label={contactData.feedback.required}>*</span>
                    </label>
                    <input
                      id="visitorEmail"
                      autoComplete="email"
                      type="email"
                      value={visitorEmail}
                      onChange={(e) => setVisitorEmail(e.target.value)}
                      placeholder={contactData.pageData.form.emailPlaceholder}
                      required
                      disabled={submitted || loading}
                    />
                  </div>

                  {/* Subject Select */}
                  <div className="form-group">
                    <label htmlFor="subject">
                      {contactData.pageData.form.subjectLabel}
                      <span className="required" aria-label={contactData.feedback.required}>*</span>
                    </label>
                    <select
                      id="subject"
                      value={selectedSubject}
                      onChange={(e) => setSelectedSubject(e.target.value)}
                      required
                      disabled={submitted || loading}
                    >
                      <option value="">{contactData.pageData.form.subjectPrompt}</option>
                      {contactData.pageData.form.subjects.map((subject) => (
                        <option key={subject.id} value={subject.id}>
                          {subject.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Description Textarea */}
                  <div className="form-group">
                    <label htmlFor="description">
                      {contactData.pageData.form.descriptionLabel}
                      <span className="required" aria-label={contactData.feedback.required}>*</span>
                    </label>
                    <textarea
                      id="description"
                      value={description}
                      maxLength={5000}
                      onChange={(e) => setDrafts({ ...drafts, [selectedSubject]: e.target.value })}
                      rows={6}
                      required
                      disabled={submitted || loading}
                    />
                    <div className="form-helper">{contactData.pageData.form.descriptionHelper}</div>
                  </div>

                  {/* Error Message */}
                  {error && <div role="alert" className="form-error">{error}</div>}

                  {/* Success Message */}
                  {submitted && (
                    <div role="status" className="form-success">
                      {contactData.pageData.form.successMessage}
                      <button type="button" onClick={() => setSubmitted(false)}>{contactData.feedback.another}</button>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    hidden={submitted}
                    type="submit"
                    className="button form-submit"
                    disabled={submitted || loading}
                  >
                    {loading ? contactData.feedback.sending : contactData.pageData.form.submitButton}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppWrapper>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div style={{ padding: '3rem 0', minHeight: '60vh' }}>{contactData.feedback.loading}</div>}>
      <ContactFormContent />
    </Suspense>
  );
}
