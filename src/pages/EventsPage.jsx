import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, ArrowRight, Filter } from 'lucide-react';
import './EventsPage.css';

const EVENTS = [
  {
    id: 1,
    date: { day: '14', month: 'JUN', year: '2026' },
    title: 'Jazz & Bourbon Night',
    time: '8 PM – 1 AM',
    type: 'Music',
    capacity: '80 guests',
    desc: 'An intimate evening with a live jazz quartet and rare bourbon tastings curated by our head mixologist. Featuring a special flight of 6 bourbons paired with house-crafted cocktails.',
    price: '₹ 1500 per person',
    img: '/gallery_3.png',
  },
  {
    id: 2,
    date: { day: '21', month: 'JUN', year: '2026' },
    title: 'Sunset Sessions',
    time: '6 PM – 11 PM',
    type: 'Experience',
    capacity: '120 guests',
    desc: 'Rooftop cocktail experience with DJ sets, acoustic performances and a specially curated summer cocktail menu. Watch the city lights come alive as night falls.',
    price: '₹ 1200 per person',
    img: '/gallery_1.png',
  },
  {
    id: 3,
    date: { day: '28', month: 'JUN', year: '2026' },
    title: 'Masterclass: The Art of Mixology',
    time: '7 PM – 10 PM',
    type: 'Workshop',
    capacity: '30 guests',
    desc: 'Learn the secrets behind our signature cocktails from award-winning bartenders in an exclusive hands-on session. Includes a welcome drink, 3-cocktail masterclass and a take-home kit.',
    price: '₹ 3500 per person',
    img: '/gallery_2.png',
  },
  {
    id: 4,
    date: { day: '05', month: 'JUL', year: '2026' },
    title: 'Black Tie Gala Evening',
    time: '7 PM – 2 AM',
    type: 'Gala',
    capacity: '200 guests',
    desc: 'Our annual black-tie evening featuring a 7-course cocktail dinner, live orchestra, and exclusive charity auction. Dress code: Black tie / Evening gown.',
    price: '₹ 6500 per person',
    img: '/hero_background.png',
  },
  {
    id: 5,
    date: { day: '12', month: 'JUL', year: '2026' },
    title: 'Ladies\' Night: Golden Hour',
    time: '7 PM – 12 AM',
    type: 'Special',
    capacity: '100 guests',
    desc: 'An exclusive evening celebrating extraordinary women. Complimentary welcome cocktail, live acoustic sets, and a curated selection of our finest sparkling wines.',
    price: 'Complimentary for ladies',
    img: '/cocktails_featured.png',
  },
  {
    id: 6,
    date: { day: '19', month: 'JUL', year: '2026' },
    title: 'Whisky & Cigar Evening',
    time: '8 PM – 12 AM',
    type: 'Tasting',
    capacity: '40 guests',
    desc: 'Explore the world\'s finest single malts paired with premium Cuban cigars, guided by our resident whisky sommelier in an intimate, members-style setting.',
    price: '₹ 4500 per person',
    img: '/about_bar.png',
  },
];

const TYPES = ['All', 'Music', 'Experience', 'Workshop', 'Gala', 'Special', 'Tasting'];

export default function EventsPage() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? EVENTS : EVENTS.filter(e => e.type === filter);

  return (
    <div className="events-page">
      <div className="page-hero">
        <div className="section-label section-label--center">What's On</div>
        <h1 className="page-hero__title">Events</h1>
        <p className="page-hero__subtitle">Curated evenings you'll talk about for years</p>
        <div className="gold-divider" style={{ margin: '1.5rem auto 0' }} />
      </div>

      <div className="section">
        <div className="container">
          {/* Filters */}
          <div className="events-page__filters">
            <div className="events-page__filter-label">
              <Filter size={14} /> Filter by Type
            </div>
            <div className="events-page__filter-tabs">
              {TYPES.map(type => (
                <button
                  key={type}
                  id={`event-filter-${type.toLowerCase()}`}
                  onClick={() => setFilter(type)}
                  className={`events-page__tab ${filter === type ? 'events-page__tab--active' : ''}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Events Grid */}
          <div className="events-page__grid">
            {filtered.map((ev, i) => (
              <div
                key={ev.id}
                className="event-full-card"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="event-full-card__img-wrap">
                  <img src={ev.img} alt={ev.title} />
                  <span className="event-full-card__type">{ev.type}</span>
                </div>
                <div className="event-full-card__body">
                  <div className="event-full-card__date-badge">
                    <span className="event-full-card__day">{ev.date.day}</span>
                    <span className="event-full-card__month">{ev.date.month} {ev.date.year}</span>
                  </div>
                  <h3 className="event-full-card__title">{ev.title}</h3>
                  <div className="event-full-card__meta">
                    <span><Clock size={13} /> {ev.time}</span>
                    <span><Users size={13} /> {ev.capacity}</span>
                    <span><MapPin size={13} /> BA BA REEBA</span>
                  </div>
                  <p className="event-full-card__desc">{ev.desc}</p>
                  <div className="event-full-card__footer">
                    <span className="event-full-card__price">{ev.price}</span>
                    <Link to="/contact" className="btn btn-primary event-full-card__btn">
                      Reserve <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Private Events CTA */}
          <div className="events-page__private">
            <div className="events-page__private-content">
              <div className="section-label section-label--center">Private Events</div>
              <h2 className="events-page__private-title">
                Planning a <em>Private Event?</em>
              </h2>
              <p className="events-page__private-desc">
                From intimate celebrations to grand corporate events, our dedicated events team 
                will craft a bespoke experience tailored to your vision. 
                Full venue buyouts available.
              </p>
              <Link to="/contact" id="private-event-btn" className="btn btn-primary">
                Enquire About Private Events
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
