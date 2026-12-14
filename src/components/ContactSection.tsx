import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Copy, Github, Linkedin, LoaderCircle, Mail, Send } from 'lucide-react';
import { LINKEDIN_PROFILE_URL } from '@/config/social';

const contactEmail = 'thembabiyela20@gmail.com';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<'success' | 'error' | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const submissionLock = useRef(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
  }, []);

  const updateCopyStatus = (status: 'copied' | 'failed') => {
    setCopyStatus(status);
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyStatus('idle'), 1800);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      updateCopyStatus('copied');
    } catch (error) {
      if (import.meta.env.DEV) console.error('Unable to copy the contact email address.', error);
      updateCopyStatus('failed');
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionLock.current) return;

    if (formData.website.trim()) {
      setSubmissionResult('error');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY.trim();

    if (!serviceId || !templateId || !publicKey) {
      if (import.meta.env.DEV) console.error('Contact form is missing required EmailJS configuration.');
      setSubmissionResult('error');
      return;
    }

    submissionLock.current = true;
    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: formData.name.trim(),
            from_email: formData.email.trim(),
            message: formData.message.trim(),
          },
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        throw new Error(detail || `Email service returned ${response.status}.`);
      }

      setSubmissionResult('success');
      setFormData({ name: '', email: '', message: '', website: '' });
    } catch (error) {
      if (import.meta.env.DEV) console.error('Contact form submission failed.', error);
      setSubmissionResult('error');
    } finally {
      submissionLock.current = false;
      setIsSubmitting(false);
    }
  };

  const emailSubject = `Portfolio contact from ${formData.name.trim() || 'website visitor'}`;
  const emailBody = [
    `Name: ${formData.name.trim()}`,
    `Email: ${formData.email.trim()}`,
    '',
    formData.message.trim(),
  ].join('\n');
  const directEmailHref = `mailto:${contactEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  return (
    <section id="contact" className="section contact-section">
      <div className="page-container contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">Have a good one in mind?</p>
          <h2>Let’s build something <span>meaningful.</span></h2>
          <p>
            Whether you have a project idea, an opportunity, or just want to talk about software,
            I’d be glad to hear from you.
          </p>
          <a className="contact-email" href={`mailto:${contactEmail}`}>
            <Mail size={18} aria-hidden="true" /> {contactEmail}
          </a>
          <div className="social-links">
            <a href="https://github.com/Themba619" target="_blank" rel="noopener noreferrer">
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
            <a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={(event) => setFormData({ ...formData, website: event.target.value })}
            />
          </div>

          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            placeholder="Your name"
            required
          />

          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={(event) => setFormData({ ...formData, email: event.target.value })}
            placeholder="you@example.com"
            required
          />

          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={(event) => setFormData({ ...formData, message: event.target.value })}
            placeholder="Tell me a little about it..."
            required
          />

          {submissionResult === 'error' && (
            <div className="form-notification form-notification-error" role="alert" aria-live="assertive" aria-atomic="true">
              <AlertTriangle className="notification-icon" size={19} aria-hidden="true" />
              <div className="notification-content">
                <h3>We couldn't send your message</h3>
                <p>Something went wrong while sending your message. Please try again or contact me directly via email.</p>
                <a className="notification-email" href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </div>
              <div className="notification-actions">
                <button className="notification-action" type="button" onClick={copyEmail}>
                  <Copy size={14} aria-hidden="true" />
                  {copyStatus === 'copied' ? 'Copied!' : copyStatus === 'failed' ? 'Copy failed' : 'Copy Email'}
                </button>
                <a className="notification-action" href={directEmailHref}>
                  <Mail size={14} aria-hidden="true" /> Email Me Directly
                </a>
              </div>
            </div>
          )}

          {submissionResult === 'success' && (
            <div className="form-notification form-notification-success" role="status" aria-live="polite" aria-atomic="true">
              <CheckCircle2 className="notification-icon" size={19} aria-hidden="true" />
              <div className="notification-content">
                <h3>Message sent successfully!</h3>
                <p>Thank you for getting in touch. I'll get back to you as soon as possible.</p>
              </div>
            </div>
          )}

          <button className="button button-primary submit-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                Sending... <LoaderCircle className="button-spinner" size={16} aria-hidden="true" />
              </>
            ) : (
              <>
                Send Message <Send size={16} aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
