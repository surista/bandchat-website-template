import { useState } from 'react';
import '../../../styles/pages/contact.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'booking',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, construct a mailto link
    const subject = encodeURIComponent(`[${formData.type}] from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nType: ${formData.type}\n\n${formData.message}`
    );
    window.location.href = `mailto:contact@frozen-assets.band?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero__title">Get in Touch</h1>
          <p className="page-hero__subtitle">
            Book us for your event or just say hello
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <h2 className="section-title">Send a Message</h2>
              {submitted ? (
                <div style={{ padding: 'var(--space-2xl)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-4xl)', marginBottom: 'var(--space-md)' }}>&#9889;</div>
                  <h3 style={{ marginBottom: 'var(--space-md)' }}>Message Sent!</h3>
                  <p>Your email client should have opened. If not, email us directly.</p>
                  <button
                    className="btn btn--secondary"
                    style={{ marginTop: 'var(--space-lg)' }}
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-field">
                    <label className="contact-field__label" htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="contact-field__input"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label className="contact-field__label" htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="contact-field__input"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label className="contact-field__label" htmlFor="type">Inquiry Type</label>
                    <select
                      id="type"
                      name="type"
                      className="contact-field__input"
                      value={formData.type}
                      onChange={handleChange}
                    >
                      <option value="booking">Booking Inquiry</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="press">Press / Media</option>
                      <option value="general">General</option>
                    </select>
                  </div>

                  <div className="contact-field">
                    <label className="contact-field__label" htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      className="contact-field__textarea"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us about your event, venue, date, and any other details..."
                    />
                  </div>

                  <button type="submit" className="btn btn--primary btn--lg">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            <div className="contact-info">
              <h2 className="section-title">Connect With Us</h2>

              <div className="contact-info__item">
                <div className="contact-info__icon">&#127925;</div>
                <div>
                  <div className="contact-info__label">Based in</div>
                  <div className="contact-info__value">Tokyo, Japan</div>
                </div>
              </div>

              <div className="contact-info__item">
                <div className="contact-info__icon">&#9993;</div>
                <div>
                  <div className="contact-info__label">Email</div>
                  <div className="contact-info__value">
                    <a href="mailto:contact@frozen-assets.band">contact@frozen-assets.band</a>
                  </div>
                </div>
              </div>

              <div className="contact-info__item">
                <div className="contact-info__icon">&#127908;</div>
                <div>
                  <div className="contact-info__label">We Play</div>
                  <div className="contact-info__value">
                    Bars, Live Houses, Corporate Events, Private Parties, Festivals
                  </div>
                </div>
              </div>

              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-lg)', marginTop: 'var(--space-xl)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Follow Us
              </h3>

              <div className="contact-socials" style={{ flexWrap: 'wrap' }}>
                <a href="https://instagram.com/frozenassetstokyo" target="_blank" rel="noopener noreferrer" className="contact-social">
                  Instagram
                </a>
                <a href="https://tiktok.com/@frozenassetstokyo" target="_blank" rel="noopener noreferrer" className="contact-social">
                  TikTok
                </a>
                <a href="https://facebook.com/frozenassetstokyo" target="_blank" rel="noopener noreferrer" className="contact-social">
                  Facebook
                </a>
                <a href="https://youtube.com/@frozenassetstokyo" target="_blank" rel="noopener noreferrer" className="contact-social">
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
