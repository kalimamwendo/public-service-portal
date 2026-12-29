import { useState } from 'react';
import { Mail, MapPin, Clock, CheckCircle2, Send, Info } from 'lucide-react';
import InputField from '../../components/forms/InputField.jsx';
import TextArea from '../../components/forms/TextArea.jsx';

export default function Contact() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({ fullName: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="public-page">
      <section className="public-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1 className="public-hero-title">Get in Touch</h1>
          <p className="public-hero-sub">
            Have feedback about the portal or questions about how institutional
            guidance works? Reach out using the form below.
          </p>
        </div>
      </section>

      <section className="public-section">
        <div className="container contact-grid">
          <div className="contact-info-card">
            <h2>Platform Support Information</h2>
            <p className="contact-lead">
              Official government contact details are not invented here. Replace
              these placeholder fields with verified institutional details prior
              to production launch.
            </p>

            <ul className="contact-meta-list">
              <li>
                <div className="contact-meta-icon" aria-hidden="true">
                  <Mail size={19} />
                </div>
                <div>
                  <strong>Email (Placeholder)</strong>
                  <span>[Official support email to be configured]</span>
                </div>
              </li>
              <li>
                <div className="contact-meta-icon" aria-hidden="true">
                  <MapPin size={19} />
                </div>
                <div>
                  <strong>Location (Placeholder)</strong>
                  <span>[Verified civic office address, Malawi]</span>
                </div>
              </li>
              <li>
                <div className="contact-meta-icon" aria-hidden="true">
                  <Clock size={19} />
                </div>
                <div>
                  <strong>Support Hours (Placeholder)</strong>
                  <span>[To be confirmed upon official deployment]</span>
                </div>
              </li>
            </ul>

            <div className="callout callout--info">
              <Info size={18} aria-hidden="true" />
              <p>
                For active emergencies or immediate safety concerns, contact
                your nearest local Malawi Police Service station directly.
              </p>
            </div>
          </div>

          <div className="surface-card contact-form-card">
            {submitted ? (
              <div className="form-success-state">
                <div className="success-circle" aria-hidden="true">
                  <CheckCircle2 size={34} />
                </div>
                <h2>Message Received (Demo)</h2>
                <p>
                  Thank you for your message. This frontend prototype simulates
                  confirmation without sending an email to a live server.
                </p>
                <button
                  type="button"
                  className="btn btn-primary btn-nav"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="card-heading">Send a Message</h2>
                <div className="form-grid-2">
                  <InputField
                    id="contact-name"
                    label="Full Name"
                    required
                    placeholder="e.g., Chisomo Banda"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    error={errors.fullName}
                  />
                  <InputField
                    id="contact-email"
                    label="Email Address"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    error={errors.email}
                  />
                </div>
                <InputField
                  id="contact-subject"
                  label="Subject"
                  required
                  placeholder="How can we help?"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  error={errors.subject}
                />
                <TextArea
                  id="contact-message"
                  label="Message"
                  required
                  rows={5}
                  placeholder="Write your question or feedback..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  error={errors.message}
                />
                <button type="submit" className="btn btn-primary btn-hero">
                  <Send size={18} aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
