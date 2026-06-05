import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown, Star, Music, Wine, Users,
  ArrowRight, MapPin, Clock, Phone
} from 'lucide-react';
import './Home.css';

/* ── Intersection Observer hook ─────────────────────────────── */
function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold: 0.12, ...options });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

/* ── Data ───────────────────────────────────────────────────── */
const STATS = [
  { value: '150+', label: 'Premium Cocktails' },
  { value: '10+',  label: 'Years of Excellence' },
  { value: '500+', label: 'Private Events' },
  { value: '4.9',  label: 'Guest Rating' },
];

const FEATURED_DRINKS = [
  {
    name: 'Reeba Royale',
    category: 'Signature',
    desc: 'Our house-crafted blend of aged rum, passion fruit, cardamom bitters and a whisper of rose.',
    price: '₹ 950',
    tag: 'Bestseller',
  },
  {
    name: 'Midnight Ember',
    category: 'Smoked',
    desc: 'Smoky mezcal kissed with dark cherry, activated charcoal and a flamed orange peel.',
    price: '₹ 1100',
    tag: 'Chef\'s Pick',
  },
  {
    name: 'Gold Rush',
    category: 'Classic',
    desc: 'Barrel-aged bourbon, honey syrup, fresh lemon and a golden turmeric dust finish.',
    price: '₹ 900',
    tag: 'Popular',
  },
  {
    name: 'The Velvet Hour',
    category: 'Mocktail',
    desc: 'Butterfly pea flower, elderflower tonic, muddled blackberries and a lavender rim.',
    price: '₹ 650',
    tag: 'Non-Alcoholic',
  },
];

const UPCOMING_EVENTS = [
  {
    date: { day: '14', month: 'JUN' },
    title: 'Jazz & Bourbon Night',
    time: '8 PM – 1 AM',
    desc: 'An intimate evening with live jazz quartet and rare bourbon tastings curated by our head mixologist.',
  },
  {
    date: { day: '21', month: 'JUN' },
    title: 'Sunset Sessions',
    time: '6 PM – 11 PM',
    desc: 'Rooftop cocktail experience with DJ sets, acoustic performances and a specially crafted summer menu.',
  },
  {
    date: { day: '28', month: 'JUN' },
    title: 'Masterclass: The Art of Mixology',
    time: '7 PM – 10 PM',
    desc: 'Learn the secrets behind our signature cocktails from award-winning bartenders in an exclusive hands-on session.',
  },
];

const GALLERY_IMAGES = [
  { src: '/gallery_1.png', span: 'wide', alt: 'Lounge seating area' },
  { src: '/gallery_2.png', span: 'tall', alt: 'Bartender at work' },
  { src: '/gallery_3.png', span: 'normal', alt: 'Live music performance' },
  { src: '/cocktails_featured.png', span: 'normal', alt: 'Signature cocktails' },
];

/* ── Component ──────────────────────────────────────────────── */
export default function Home() {
  const [aboutRef,  aboutInView]  = useInView();
  const [statsRef,  statsInView]  = useInView();
  const [menuRef,   menuInView]   = useInView();
  const [eventsRef, eventsInView] = useInView();
  const [gallRef,   gallInView]   = useInView();
  const [ctaRef,    ctaInView]    = useInView();

  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home">

      {/* ═══════════ HERO ═══════════ */}
      <section id="hero" className="hero">
        <div
          className="hero__bg"
          style={{ backgroundImage: 'url(/hero_background.png)' }}
        />
        <div className="hero__overlay" />
        <div className="hero__particles">
          {[...Array(20)].map((_, i) => (
            <span key={i} className="hero__particle" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 6}s`,
            }} />
          ))}
        </div>

        <div className="hero__content">
          <div className="section-label section-label--center animate-fadeInUp">
            Premium Lounge Experience
          </div>
          <h1 className="hero__title animate-fadeInUp delay-2">
            <span className="hero__title-ba">BA BA</span>
            <span className="hero__title-reeba">REEBA</span>
          </h1>
          <p className="hero__subtitle animate-fadeInUp delay-3">
            Where every evening becomes an extraordinary memory.<br />
            Crafted cocktails. Live music. Unforgettable nights.
          </p>
          <div className="hero__actions animate-fadeInUp delay-4">
            <Link to="/contact" id="hero-book-btn" className="btn btn-primary hero__btn">
              Book a Table
            </Link>
            <Link to="/menu" id="hero-menu-btn" className="btn btn-outline hero__btn">
              View Menu
            </Link>
          </div>

          <div className="hero__scroll" onClick={scrollDown} role="button" tabIndex={0}
               onKeyDown={e => e.key === 'Enter' && scrollDown()}>
            <span className="hero__scroll-label">Scroll to explore</span>
            <ChevronDown size={18} />
          </div>
        </div>

        {/* Gold corner decorations */}
        <span className="hero__corner hero__corner--tl" />
        <span className="hero__corner hero__corner--br" />
      </section>

      {/* ═══════════ ABOUT ═══════════ */}
      <section id="about" className="section home-about" ref={aboutRef}>
        <div className="container">
          <div className={`home-about__grid ${aboutInView ? 'is-visible' : ''}`}>
            <div className="home-about__image-wrap">
              <img src="/about_bar.png" alt="BA BA REEBA lounge interior" className="home-about__image" />
              <div className="home-about__image-badge">
                <Star size={16} fill="currentColor" />
                <span>Est. 2014</span>
              </div>
            </div>
            <div className="home-about__content">
              <div className="section-label">Our Story</div>
              <h2 className="section-title">
                A Legacy of <em>Extraordinary</em><br />Evenings
              </h2>
              <div className="gold-divider gold-divider--left" />
              <p className="home-about__text">
                Born from a passion for the finer things, BA BA REEBA opened its doors in 2014 
                with one simple promise — to craft evenings that linger in memory long after the 
                last sip.
              </p>
              <p className="home-about__text">
                Nestled in the heart of the city, our lounge is a sanctuary for those who 
                appreciate the art of fine cocktails, soulful live music, and an atmosphere 
                where every detail has been thoughtfully curated.
              </p>
              <div className="home-about__features">
                {[
                  { icon: <Wine size={18} />, text: 'Artisanal Cocktails' },
                  { icon: <Music size={18} />,    text: 'Live Performances'   },
                  { icon: <Users size={18} />,    text: 'Private Events'       },
                ].map(({ icon, text }) => (
                  <div key={text} className="home-about__feature">
                    <span className="home-about__feature-icon">{icon}</span>
                    <span className="home-about__feature-text">{text}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn btn-primary home-about__cta">
                Reserve Your Experience <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ STATS ═══════════ */}
      <section className="home-stats" ref={statsRef}>
        <div className="container">
          <div className={`home-stats__grid ${statsInView ? 'is-visible' : ''}`}>
            {STATS.map(({ value, label }, i) => (
              <div key={label} className="home-stats__item" style={{ animationDelay: `${i * 0.12}s` }}>
                <span className="home-stats__value">{value}</span>
                <span className="home-stats__label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ MENU PREVIEW ═══════════ */}
      <section id="menu-preview" className="section home-menu section--dark" ref={menuRef}>
        <div className="container">
          <div className={`home-menu__header text-center ${menuInView ? 'is-visible' : ''}`}>
            <div className="section-label section-label--center">Signature Drinks</div>
            <h2 className="section-title">Cocktails Crafted with<br /><em>Passion & Precision</em></h2>
            <div className="gold-divider" />
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Each cocktail tells a story. Our mixologists blend the finest spirits with
              hand-sourced botanicals to create experiences in a glass.
            </p>
          </div>

          <div className={`home-menu__cards ${menuInView ? 'is-visible' : ''}`}>
            {FEATURED_DRINKS.map((drink, i) => (
              <div
                key={drink.name}
                className="drink-card"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="drink-card__header">
                  <div>
                    <span className="drink-card__category">{drink.category}</span>
                    <h3 className="drink-card__name">{drink.name}</h3>
                  </div>
                  <span className="drink-card__tag">{drink.tag}</span>
                </div>
                <p className="drink-card__desc">{drink.desc}</p>
                <div className="drink-card__footer">
                  <span className="drink-card__price">{drink.price}</span>
                  <div className="drink-card__dots">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={10} fill="currentColor" className="drink-card__star" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="home-menu__cta text-center">
            <Link to="/menu" id="view-full-menu-btn" className="btn btn-outline">
              View Full Menu <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ EVENTS ═══════════ */}
      <section id="events" className="section home-events section--surface" ref={eventsRef}>
        <div className="container">
          <div className={`home-events__header ${eventsInView ? 'is-visible' : ''}`}>
            <div>
              <div className="section-label">Upcoming Events</div>
              <h2 className="section-title">Nights to<br /><em>Remember</em></h2>
              <div className="gold-divider gold-divider--left" />
            </div>
            <Link to="/events" className="btn btn-outline hide-mobile">
              All Events <ArrowRight size={15} />
            </Link>
          </div>

          <div className={`home-events__list ${eventsInView ? 'is-visible' : ''}`}>
            {UPCOMING_EVENTS.map((ev, i) => (
              <div
                key={ev.title}
                className="event-card"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="event-card__date">
                  <span className="event-card__day">{ev.date.day}</span>
                  <span className="event-card__month">{ev.date.month}</span>
                </div>
                <div className="event-card__body">
                  <h3 className="event-card__title">{ev.title}</h3>
                  <div className="event-card__meta">
                    <Clock size={13} />
                    <span>{ev.time}</span>
                  </div>
                  <p className="event-card__desc">{ev.desc}</p>
                </div>
                <Link to="/contact" className="btn btn-outline event-card__btn">
                  Reserve
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center hide-desktop" style={{ marginTop: '2rem' }}>
            <Link to="/events" className="btn btn-outline">All Events <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      {/* ═══════════ GALLERY PREVIEW ═══════════ */}
      <section id="gallery-preview" className="section home-gallery" ref={gallRef}>
        <div className="container--wide">
          <div className={`home-gallery__header text-center ${gallInView ? 'is-visible' : ''}`}>
            <div className="section-label section-label--center">The Atmosphere</div>
            <h2 className="section-title">Step Inside <em>BA BA REEBA</em></h2>
            <div className="gold-divider" />
          </div>

          <div className={`home-gallery__grid ${gallInView ? 'is-visible' : ''}`}>
            {GALLERY_IMAGES.map((img, i) => (
              <div
                key={img.src}
                className={`home-gallery__item home-gallery__item--${img.span}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <img src={img.src} alt={img.alt} />
                <div className="home-gallery__overlay" />
              </div>
            ))}
          </div>

          <div className="home-gallery__cta text-center">
            <Link to="/gallery" id="view-gallery-btn" className="btn btn-outline">
              View Full Gallery <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ LOCATION STRIP ═══════════ */}
      <section className="home-location section--dark" ref={ctaRef}>
        <div className="container">
          <div className={`home-location__grid ${ctaInView ? 'is-visible' : ''}`}>
            <div className="home-location__info">
              <div className="section-label">Find Us</div>
              <h2 className="section-title" style={{ fontSize: '2rem' }}>
                Come Experience<br /><em>The Night</em>
              </h2>
              <ul className="home-location__details">
                <li>
                  <MapPin size={16} className="text-gold" />
                  <span>123 Luxury Lane, Jubilee Hills, Hyderabad 500033</span>
                </li>
                <li>
                  <Clock size={16} className="text-gold" />
                  <span>Mon–Thu: 7PM–1AM &nbsp;|&nbsp; Fri–Sat: 7PM–3AM &nbsp;|&nbsp; Sun: 6PM–12AM</span>
                </li>
                <li>
                  <Phone size={16} className="text-gold" />
                  <a href="tel:+914012345678">+91 40 1234 5678</a>
                </li>
              </ul>
              <div className="home-location__actions">
                <Link to="/contact" id="home-reserve-btn" className="btn btn-primary">
                  Make a Reservation
                </Link>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  Get Directions
                </a>
              </div>
            </div>
            <div className="home-location__map-wrap">
              <div className="home-location__map-placeholder">
                <MapPin size={40} className="text-gold" />
                <p>BA BA REEBA</p>
                <span>Jubilee Hills, Hyderabad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
