'use client';

import { useState } from 'react';
import AppWrapper from '../app';
import contactData from '@/util/contact-data.json';
import NetworkBackground from '@/components/network-background/network-background';
import RevealObserver from '@/components/reveal/reveal';
import './contact.css';

export default function ContactPage() {
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [description, setDescription] = useState('');
  const [isDirty, setIsDirty] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubjectChange = (subjectId: string) => {
    setSelectedSubject(subjectId);
    if (!isDirty) {
      const subject = contactData.pageData.form.subjects.find(s => s.id === subjectId);
      if (subject) {
        setDescription(subject.draft);
      }
    }
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value);
    setIsDirty(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!visitorName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!visitorEmail.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!selectedSubject) {
      setError('Please select a subject.');
      return;
    }
    if (!description.trim()) {
      setError('Please enter a message.');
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

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to send message');
        setLoading(false);
        return;
      }

      setSubmitted(true);
      setLoading(false);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setVisitorName('');
        setVisitorEmail('');
        setSelectedSubject('');
        setDescription('');
        setIsDirty(false);
      }, 3000);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
      setLoading(false);
    }
  };

  const emailOption = contactData.contactOptions.find(opt => opt.id === 'email');
  const whatsappOption = contactData.contactOptions.find(opt => opt.id === 'whatsapp');

  return (
    <AppWrapper>
      <RevealObserver />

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
                <h1 className="reveal">{contactData.pageData.heading}</h1>
                <p className="contact-intro reveal">{contactData.pageData.description}</p>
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
                      className="contact-card reveal"
                      target={option.type === 'social' || option.id === 'whatsapp' ? '_blank' : undefined}
                      rel="noopener noreferrer"
                    >
                      <div className="card-emoji" aria-hidden="true">{option.icon}</div>
                      <div className="card-content">
                        <h3>{option.title}</h3>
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
                      Name
                      <span className="required" aria-label="required">*</span>
                    </label>
                    <input
                      id="visitorName"
                      type="text"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="Your name"
                      required
                      disabled={submitted || loading}
                    />
                  </div>

                  {/* Email/Contact Field */}
                  <div className="form-group">
                    <label htmlFor="visitorEmail">
                      {contactData.pageData.form.emailLabel}
                      <span className="required" aria-label="required">*</span>
                    </label>
                    <input
                      id="visitorEmail"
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
                      <span className="required" aria-label="required">*</span>
                    </label>
                    <select
                      id="subject"
                      value={selectedSubject}
                      onChange={(e) => handleSubjectChange(e.target.value)}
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
                      <span className="required" aria-label="required">*</span>
                    </label>
                    <textarea
                      id="description"
                      value={description}
                      onChange={handleDescriptionChange}
                      rows={6}
                      required
                      disabled={submitted || loading}
                    />
                    <div className="form-helper">{contactData.pageData.form.descriptionHelper}</div>
                  </div>

                  {/* Error Message */}
                  {error && <div className="form-error">{error}</div>}

                  {/* Success Message */}
                  {submitted && (
                    <div className="form-success">
                      {contactData.pageData.form.successMessage}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="button form-submit"
                    disabled={submitted || loading}
                  >
                    {loading ? 'Sending...' : contactData.pageData.form.submitButton}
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
