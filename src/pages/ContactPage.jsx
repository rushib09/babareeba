import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import './ContactPage.css';

const TIME_SLOTS = [
  '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
  '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM',
];

const PARTY_SIZES = ['1–2', '3–4', '5–6', '7–10', '11–15', '16+'];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    date: '', time: '', guests: '',
    occasion: '', requests: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1600));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="section-label section-label--center">We'd Love to Host You</div>
        <h1 className="page-hero__title">Reservations</h1>
        <p className="page-hero__subtitle">
          Reserve your table or enquire about private events
        </p>
        <div className="gold-divider" style={{ margin: '1.5rem auto 0' }} />
      </div>

      <div className="section">
        <div className="container">
          <div className="contact-page__grid">

            {/* LEFT: Info */}
            <div className="contact-page__info">
              <div className="section-label">Get in Touch</div>
              <h2 className="section-title" style={{ fontSize: '2rem' }}>
                Visit <em>BA BA REEBA</em>
              </h2>
              <div className="gold-divider gold-divider--left" />
              <p className="contact-page__intro">
                Whether it's an intimate dinner for two or a grand celebration, 
                our team is dedicated to crafting an unforgettable evening for you.
              </p>

              <ul className="contact-page__details">
                <li className="contact-page__detail-item">
                  <span className="contact-page__detail-icon">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact-page__detail-label">Address</span>
                    <span className="contact-page__detail-value">
                      123 Luxury Lane, Jubilee Hills<br />
                      Hyderabad, Telangana 500033
                    </span>
                  </div>
                </li>
                <li className="contact-page__detail-item">
                  <span className="contact-page__detail-icon">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="contact-page__detail-label">Phone</span>
                    <a href="tel:+914012345678" className="contact-page__detail-value contact-page__link">
                      +91 40 1234 5678
                    </a>
                  </div>
                </li>
                <li className="contact-page__detail-item">
                  <span className="contact-page__detail-icon">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="contact-page__detail-label">Email</span>
                    <a href="mailto:hello@babareeba.club" className="contact-page__detail-value contact-page__link">
                      hello@babareeba.club
                    </a>
                  </div>
                </li>
              </ul>

              {/* Hours */}
              <div className="contact-page__hours">
                <div className="section-label" style={{ marginBottom: '1.2rem' }}>
                  <Clock size={14} /> Opening Hours
                </div>
                <ul className="contact-page__hours-list">
                  {[
                    { days: 'Monday – Thursday', time: '7:00 PM – 1:00 AM' },
                    { days: 'Friday – Saturday',  time: '7:00 PM – 3:00 AM' },
                    { days: 'Sunday',              time: '6:00 PM – 12:00 AM' },
                  ].map(({ days, time }) => (
                    <li key={days} className="contact-page__hours-row">
                      <span className="contact-page__hours-day">{days}</span>
                      <span className="contact-page__hours-dots" />
                      <span className="contact-page__hours-time">{time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Map placeholder */}
              <div className="contact-page__map">
                <div className="contact-page__map-placeholder">
                  <MapPin size={32} style={{ color: 'var(--gold)' }} />
                  <p>BA BA REEBA</p>
                  <span>Jubilee Hills, Hyderabad</span>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{ marginTop: '1rem', fontSize: '0.68rem', padding: '0.55rem 1.2rem' }}
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT: Form */}
            <div className="contact-page__form-wrap">
              {submitted ? (
                <div className="contact-page__success">
                  <CheckCircle size={60} className="contact-page__success-icon" />
                  <h3 className="contact-page__success-title">Reservation Confirmed!</h3>
                  <p className="contact-page__success-text">
                    Thank you, <strong>{form.name}</strong>! We've received your reservation 
                    request and will confirm via email within 2 hours. We look forward to 
                    hosting you at BA BA REEBA.
                  </p>
                  <button
                    id="new-reservation-btn"
                    className="btn btn-outline"
                    onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',date:'',time:'',guests:'',occasion:'',requests:'' }); }}
                  >
                    Make Another Reservation
                  </button>
                </div>
              ) : (
                <form
                  id="reservation-form"
                  className="contact-page__form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <h3 className="contact-page__form-title">Reserve a Table</h3>
                  <div className="gold-divider gold-divider--left" style={{ marginBottom: '2rem' }} />

                  <div className="contact-page__form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">Full Name *</label>
                      <input
                        id="name" name="name" type="text"
                        className="form-input" placeholder="Your full name"
                        value={form.name} onChange={handleChange} required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="email">Email *</label>
                      <input
                        id="email" name="email" type="email"
                        className="form-input" placeholder="your@email.com"
                        value={form.email} onChange={handleChange} required
                      />
                    </div>
                  </div>

                  <div className="contact-page__form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">Phone Number</label>
                      <input
                        id="phone" name="phone" type="tel"
                        className="form-input" placeholder="+91 00000 00000"
                        value={form.phone} onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="date">Date *</label>
                      <input
                        id="date" name="date" type="date"
                        className="form-input"
                        value={form.date} onChange={handleChange} required
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>

                  <div className="contact-page__form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="time">Preferred Time *</label>
                      <select
                        id="time" name="time"
                        className="form-select"
                        value={form.time} onChange={handleChange} required
                      >
                        <option value="">Select a time</option>
                        {TIME_SLOTS.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="guests">Party Size *</label>
                      <select
                        id="guests" name="guests"
                        className="form-select"
                        value={form.guests} onChange={handleChange} required
                      >
                        <option value="">Number of guests</option>
                        {PARTY_SIZES.map(s => (
                          <option key={s} value={s}>{s} guests</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="occasion">Occasion</label>
                    <select
                      id="occasion" name="occasion"
                      className="form-select"
                      value={form.occasion} onChange={handleChange}
                    >
                      <option value="">Select occasion (optional)</option>
                      {['Birthday', 'Anniversary', 'Date Night', 'Business Dinner',
                        'Celebration', 'Corporate Event', 'Bachelorette', 'Other']
                        .map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="requests">Special Requests</label>
                    <textarea
                      id="requests" name="requests"
                      className="form-textarea"
                      placeholder="Dietary requirements, seating preferences, special arrangements..."
                      value={form.requests} onChange={handleChange}
                    />
                  </div>

                  <button
                    id="submit-reservation"
                    type="submit"
                    className={`btn btn-primary contact-page__submit ${loading ? 'contact-page__submit--loading' : ''}`}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="contact-page__spinner" />
                        Confirming…
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Confirm Reservation
                      </>
                    )}
                  </button>

                  <p className="contact-page__form-note">
                    * Required fields. Reservations are confirmed within 2 hours via email.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
