import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  typology: 'Residential Bungalow',
  location: '',
  area: '',
  brief: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.brief.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-grid">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              New Commissions
            </span>
            <h2 className="section-title" style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>
              Begin a <em>conversation</em>
            </h2>
            <p className="section-lead">
              {STUDIO_PROFILE.availability}. Share your site context, timeline, and
              aspirations to schedule an initial studio consultation.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-info-label">Studio Address</div>
                <div className="contact-info-val">{STUDIO_PROFILE.address}</div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-label">Direct Email</div>
                <div className="contact-info-val">
                  <a href={`mailto:${STUDIO_PROFILE.email}`}>{STUDIO_PROFILE.email}</a>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-label">Telephone</div>
                <div className="contact-info-val">
                  <a href="tel:+919373277853">{STUDIO_PROFILE.phone}</a>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-label">Instagram (Sketches &amp; Updates)</div>
                <div className="contact-info-val">
                  <a
                    href="https://instagram.com/sai_kamble2002"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {STUDIO_PROFILE.instagram}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="form-success-box">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-terracotta)' }}>
                  <CheckCircle2 size={20} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                    Commission Dossier Received
                  </span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 500 }}>
                  Thank you, {form.name}.
                </h3>
                <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                  Your brief for a <strong>{form.typology}</strong>{' '}
                  {form.location ? `in ${form.location}` : ''} has been logged.{' '}
                  {STUDIO_PROFILE.architectName} and the studio team will respond
                  within two business days.
                </p>
                <div>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleSubmit}>
                <div className="form-row-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="name">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="form-input"
                      placeholder="e.g. Ananya Kulkarni"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="email">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="form-input"
                      placeholder="ananya@domain.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label className="form-label" htmlFor="typology">
                      Project Typology
                    </label>
                    <select
                      id="typology"
                      name="typology"
                      className="form-select"
                      value={form.typology}
                      onChange={handleChange}
                    >
                      <option value="Residential Bungalow">Residential Bungalow</option>
                      <option value="Religious / Temple Architecture">Religious / Temple Architecture</option>
                      <option value="Interior Design">Interior Design</option>
                      <option value="Industrial Facility">Industrial Facility</option>
                      <option value="Mixed-Use / High-Rise">Mixed-Use / High-Rise</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="area">
                      Estimated Built Area
                    </label>
                    <input
                      id="area"
                      name="area"
                      type="text"
                      className="form-input"
                      placeholder="e.g. 450 m² / 4,800 sq.ft"
                      value={form.area}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="location">
                    Site Location
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    className="form-input"
                    placeholder="City, region, or terrain context"
                    value={form.location}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="brief">
                    Project Brief &amp; Timeline *
                  </label>
                  <textarea
                    id="brief"
                    name="brief"
                    required
                    className="form-textarea"
                    placeholder="Tell us about your site, architectural aspirations, and target schedule..."
                    value={form.brief}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <button type="submit" className="btn btn-primary">
                    <span>Send Commission Inquiry</span>
                    <Send size={15} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
