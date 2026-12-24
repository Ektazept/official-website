"use client";

import { useEffect, useRef, useState } from "react";
import ContactIcon from "@/components/contact-icon";
import contactData from "@/util/contact-data.json";
import "./contact-dialog.css";

interface ContactDialogProps {
  onClose: () => void;
}

export default function ContactDialog({ onClose }: ContactDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [showComposer, setShowComposer] = useState(false);
  const [subject, setSubject] = useState(contactData.dialog.initialSubject);
  const [message, setMessage] = useState(contactData.dialog.draft);

  useEffect(() => {
    if (!dialogRef.current) return;

    const dialog = dialogRef.current;
    
    if (!dialog.open) {
      dialog.showModal();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dialog.classList.add("is-closing");
        setTimeout(() => {
          onClose();
        }, 180);
      }
    };

    dialog.addEventListener("keydown", handleKeyDown);
    return () => dialog.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.classList.add("is-closing");
      setTimeout(() => {
        onClose();
      }, 180);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${contactData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  const handleWhatsApp = () => {
    const whatsappOption = contactData.contactOptions.find(o => o.id === "whatsapp");
    if (whatsappOption && whatsappOption.type === "whatsapp" && whatsappOption.draftMessage) {
      const message = encodeURIComponent(whatsappOption.draftMessage);
      const url = `https://wa.me/${whatsappOption.phoneNumber}?text=${message}`;
      window.open(url, "_blank");
    }
  };

  const sortedOptions = [...contactData.contactOptions].sort((a, b) => a.order - b.order);

  return (
    <dialog ref={dialogRef} className="site-dialog contact-dialog">
      <div className="dialog-panel contact-dialog-panel">
        <button 
          type="button" 
          className="dialog-close" 
          onClick={handleClose} 
          aria-label={contactData.dialog.close}
        >
          ×
        </button>

        <div className="contact-dialog-intro">
          <p className="dialog-eyebrow">{contactData.dialog.eyebrow}</p>
          <h2>{contactData.dialog.heading}</h2>
          <p>{contactData.dialog.description}</p>
        </div>

        <div className={`contact-dialog-layout ${showComposer ? "has-composer" : ""}`} id="contactDialogLayout">
          <div className="contact-options" aria-label={contactData.dialog.options}>
            {sortedOptions.map((option) => {
              if (option.type === "email" && option.href) {
                return (
                  <a key={option.id} className="contact-option" href={option.href}>
                    <span className="contact-option-icon" aria-hidden="true"><ContactIcon name={option.id} /></span>
                    <span>
                      <strong>{option.title}</strong>
                      <small>{option.description}</small>
                    </span>
                    <b aria-hidden="true">↗</b>
                  </a>
                );
              }

              if (option.type === "whatsapp") {
                return (
                  <button
                    key={option.id}
                    type="button"
                    className="contact-option"
                    onClick={handleWhatsApp}
                  >
                    <span className="contact-option-icon contact-icon-whatsapp" aria-hidden="true"><ContactIcon name={option.id} /></span>
                    <span>
                      <strong>{option.title}</strong>
                      <small>{option.description}</small>
                    </span>
                    <b aria-hidden="true">→</b>
                  </button>
                );
              }

              if (option.type === "message") {
                return (
                  <button
                    key={option.id}
                    type="button"
                    className="contact-option"
                    onClick={() => setShowComposer(!showComposer)}
                    aria-expanded={showComposer}
                  >
                    <span className="contact-option-icon" aria-hidden="true"><ContactIcon name={option.id} /></span>
                    <span>
                      <strong>{option.title}</strong>
                      <small>{option.description}</small>
                    </span>
                    <b aria-hidden="true">{showComposer ? "−" : "→"}</b>
                  </button>
                );
              }

              if ((option.type === "link" || option.type === "social") && option.href) {
                return (
                  <a key={option.id} className="contact-option" href={option.href}>
                    <span className="contact-option-icon" aria-hidden="true"><ContactIcon name={option.id} /></span>
                    <span>
                      <strong>{option.title}</strong>
                      <small>{option.description}</small>
                    </span>
                    <b aria-hidden="true">↗</b>
                  </a>
                );
              }

              return null;
            })}

            <p className="contact-disclaimer">
              {contactData.dialog.disclaimer}
            </p>
          </div>

          {showComposer && (
            <form className="message-composer" id="contactComposer" onSubmit={handleSubmit}>
              <div className="composer-heading">
                <strong>{contactData.dialog.composer}</strong>
                <span>{contactData.dialog.editable}</span>
              </div>

              <label htmlFor="messageSubject">{contactData.pageData.form.subjectLabel}</label>
              <input
                id="messageSubject"
                name="subject"
                type="text"
                list="messageSubjects"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                autoComplete="off"
              />
              <datalist id="messageSubjects">
                {contactData.pageData.form.subjects.map((subject) => (
                  <option key={subject.id} value={subject.label} />
                ))}
              </datalist>

              <label htmlFor="messageBody">{contactData.dialog.message}</label>
              <textarea
                id="messageBody"
                name="message"
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>

              <label htmlFor="messageEmail">{contactData.dialog.email} <span>{contactData.dialog.optional}</span></label>
              <input
                id="messageEmail"
                name="email"
                type="email"
                placeholder={contactData.dialog.placeholder}
                autoComplete="email"
              />

              <button type="submit" className="button composer-submit">
                {contactData.dialog.submit} <span aria-hidden="true">→</span>
              </button>
              <p className="composer-note">{contactData.dialog.note}</p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
