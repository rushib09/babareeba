import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import './Home.css';

const ASSET_ROOT = 'https://www.babareeba.club/assets/';

const assets = {
  logo: `${ASSET_ROOT}logo-Bybhg_qO.png`,
  logoColor: `${ASSET_ROOT}logo-2-CscfchMz.png`,
  title: `${ASSET_ROOT}BABA%20REEBA%20(2)-D5F2eb3D.png`,
  music: `${ASSET_ROOT}Play%20the%20music%20(1)-Bnb6b9sd.png`,
  heroVideo: `${ASSET_ROOT}Untitled%20design%20(9)-BgAm71Dn.mp4`,
  aboutLeft: `${ASSET_ROOT}about-left-BYj9N-z2.png`,
  aboutRight: `${ASSET_ROOT}about-right-C6fAZqk-.png`,
};

const portfolio = [
  'portfolio-2-B9bJUlp2.png',
  'portfolio-3-nQa-6nt-.png',
  'portfolio-5-BiZJQZAo.png',
  'portfolio-6-CZBTzKit.png',
  'portfolio-7-RRYbMGga.png',
  'portfolio-8-_OF5oWFU.png',
  'portfolio-9-vQTu5WP1.png',
  'portfolio-10-Davww4zy.png',
  'portfolio-13-BV4lPzH2.jpeg',
  'portfolio-14-BegofFqj.jpeg',
  'portfolio-15-B_G-D4qp.jpeg',
  'portfolio-16-DcIR64pj.jpeg',
].map((file) => `${ASSET_ROOT}${file}`);

const cocktails = [
  {
    name: 'Matcha Mirage',
    image: `${ASSET_ROOT}1-DL1gWdqW.png`,
    desc: 'A vibrant sous-vide infusion of earthy tea, berry sweetness, and a crisp balanced finish.',
  },
  {
    name: 'Roots & Fire',
    image: `${ASSET_ROOT}2-CTWgW1OZ.png`,
    desc: 'A clarified take on earthy roots, orchard spice, and a polished slow-burning finish.',
  },
  {
    name: 'Moonlight Betel',
    image: `${ASSET_ROOT}3-BwABNt_l.png`,
    desc: 'Botanical herbs and floral sweetness that shift color right before your eyes.',
  },
  {
    name: "It's Not a Picante",
    image: `${ASSET_ROOT}4-DJFncUz_.png`,
    desc: 'Tropical sweetness, citrus lift, and a sharp double-hit of heat.',
  },
  {
    name: 'Chikoo Chiller',
    image: `${ASSET_ROOT}5-BpdXL7YC.png`,
    desc: 'Malted tropical sweetness, warm spice, and a crisp orchard bite.',
  },
  {
    name: 'Forbidden Tropic',
    image: `${ASSET_ROOT}6-BNdmjwdK.png`,
    desc: 'Milk-clarified tropical tang with a smooth savory herbal finish.',
  },
  {
    name: 'Clear Libre',
    image: `${ASSET_ROOT}7-CVPEdtwH.png`,
    desc: 'CO2-charged cola nostalgia with creamy nut butter and sparkling vanilla.',
  },
  {
    name: 'Cold Ritual',
    image: `${ASSET_ROOT}8-DG4LWGSW.png`,
    desc: 'Bold coffee, creamy nut butter, and a cool tropical finish.',
  },
];

const guestImages = [
  `${ASSET_ROOT}img-1-obptkkjH.jpg`,
  `${ASSET_ROOT}img-2-Bof4LoFn.jpg`,
  `${ASSET_ROOT}img-3-CGmA9hJj.jpg`,
];

const testimonials = [
  {
    quote: '"The moment you step in, you feel it. This is not just a bar, it is a world. BA BA REEBA understands luxury."',
    image: guestImages[0],
  },
  {
    quote: '"Every detail whispers sophistication. From the jazz to the pour, it is an experience that stays with you."',
    image: guestImages[1],
  },
  {
    quote: '"If secrets had a home, it would look like this. Intimate, bold, and unforgettable."',
    image: guestImages[2],
  },
];

function clamp(value, min = 0, max = 1) {
  return Math.min(Math.max(value, min), max);
}

function useScrollProgress() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const section = ref.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const range = Math.max(1, rect.height - window.innerHeight);
      setProgress(clamp(-rect.top / range));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return [ref, progress];
}

function Marquee({ children }) {
  return (
    <section className="marquee" aria-label="Scrolling brand statement">
      <div className="marquee__track">
        {[0, 1, 2, 3].map((item) => (
          <span key={item} className="marquee__text">{children}</span>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const audioRef = useRef(null);
  const [galleryRef, galleryProgress] = useScrollProgress();
  const [portfolioRef, portfolioProgress] = useScrollProgress();
  const [playing, setPlaying] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeCategory, setActiveCategory] = useState('Food');

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = 0.28;
  }, []);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  const moveTestimonial = (direction) => {
    setActiveTestimonial((current) => {
      const next = current + direction;
      if (next < 0) return testimonials.length - 1;
      if (next >= testimonials.length) return 0;
      return next;
    });
  };

  const galleryStep = galleryProgress * guestImages.length;

  return (
    <div className="bbr-home">
      <section id="home" className="bbr-hero">
        <video className="bbr-hero__video" autoPlay muted loop playsInline>
          <source src={assets.heroVideo} type="video/mp4" />
        </video>
        <div className="bbr-hero__shade" />

        <audio ref={audioRef} loop preload="none" src="" />

        <button
          className="bbr-hero__music"
          type="button"
          onClick={toggleAudio}
          aria-label={playing ? 'Pause music' : 'Play music'}
        >
          <img src={assets.music} alt="" aria-hidden="true" />
          <span>{playing ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}</span>
        </button>

        <div className="bbr-hero__content">
          <div className="bbr-hero__seal">
            <img src={assets.logoColor} alt="Babareeba Logo" />
          </div>
          <img className="bbr-hero__title" src={assets.title} alt="BA BA REEBA" />
          <p className="bbr-hero__line">
            THIS IS FOOD THAT MOVES YOU TO TASTE, TO TAP, TO TUNE IN
          </p>
        </div>

        <a className="bbr-scroll" href="#about" aria-label="Scroll to discover">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="scrollCircle" d="M 60, 60 m -45, 0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0" />
            </defs>
            <text>
              <textPath href="#scrollCircle">SCROLL - DISCOVER - SCROLL - EXPLORE - </textPath>
            </text>
          </svg>
          <ArrowDown size={22} />
        </a>
      </section>

      <Marquee>MUSIC MAKES MY HEART GO BABA REEBA</Marquee>

      <section id="about" className="bbr-about">
        <div className="bbr-about__media bbr-about__media--left">
          <img src={assets.aboutLeft} alt="Interior view left" />
        </div>
        <div className="bbr-about__copy">
          <img src={assets.logo} alt="BA BA REEBA" className="bbr-about__logo" />
          <h1>BA BA REEBA</h1>
          <p className="bbr-about__lead">
            is not just a bar, it is a vault for those who live with intention.
          </p>
          <p>
            Every pour, every playlist, every piece of worn-in furniture is chosen with care.
            We are not about the noise or the rush. We are about presence: the kind that
            lingers in a well-crafted drink, a meaningful pause, or a late-night conversation
            that stays with you.
          </p>
          <a className="bbr-link" href="#portfolio">Curious about us?</a>
        </div>
        <div className="bbr-about__media bbr-about__media--right">
          <img src={assets.aboutRight} alt="Interior view right" />
        </div>
      </section>

      <section id="portfolio" className="bbr-portfolio" ref={portfolioRef}>
        <div className="bbr-section-heading">
          <p className="section-label">WHAT WE OFFER</p>
          <h2>Good music. Great crowd. Perfect vibes.</h2>
          <span>Just a glimpse of what awaits you inside</span>
        </div>
        <div className="bbr-portfolio-tabs">
          {['Food', 'Cocktails', 'Ambiance'].map(tab => (
            <button
              key={tab}
              className={`bbr-portfolio-tab ${activeCategory === tab ? 'bbr-portfolio-tab--active' : ''}`}
              onClick={() => setActiveCategory(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="bbr-portfolio__grid">
          {portfolio.map((src, index) => {
            const itemProgress = clamp(portfolioProgress * portfolio.length - index);
            const scale = 1 - itemProgress * 0.15;
            const opacity = 1 - itemProgress * 0.4;
            const y = itemProgress * 30;
            
            return (
              <figure 
                className={`bbr-portfolio__item bbr-portfolio__item--${(index % 5) + 1}`} 
                key={src}
                style={{ 
                  animationDelay: `${(index % 4) * 0.1}s`,
                  transform: `translate3d(0, ${y}px, 0) scale(${scale})`,
                  opacity,
                  transition: 'transform 0.3s ease-out, opacity 0.3s ease-out'
                }}
              >
                <img src={src} alt={`Portfolio image ${index + 1}`} loading="lazy" />
                <div className="bbr-portfolio__overlay">
                  <span className="bbr-portfolio__label">{activeCategory}</span>
                </div>
              </figure>
            );
          })}
        </div>
      </section>

      <section id="menu" className="bbr-cocktails">
        <div className="bbr-section-heading">
          <p className="section-label">SIGNATURE CRAFTS</p>
          <h2>Each pour tells a story.</h2>
          <span>Discover our handcrafted cocktail selection.</span>
        </div>
        <div className="bbr-cocktails__grid">
          {cocktails.map((drink, idx) => (
            <article className="bbr-cocktail" key={drink.name} style={{ animationDelay: `${(idx % 4) * 0.08}s` }}>
              <div className="bbr-cocktail__image">
                <img src={drink.image} alt={drink.name} loading="lazy" />
              </div>
              <div className="bbr-cocktail__content">
                <h3 className="bbr-cocktail__name">{drink.name}</h3>
                <p className="bbr-cocktail__desc">{drink.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="gallery" className="bbr-guests" ref={galleryRef}>
        <div className="bbr-guests__sticky">
          <div className="bbr-guests__intro">
            <p>GUEST EXPERIENCES</p>
            <span>{String(Math.min(Math.floor(galleryStep) + 1, guestImages.length)).padStart(2, '0')} / 03</span>
          </div>
          <div className="bbr-guests__stack" aria-label="Guest experience gallery">
            {guestImages.map((src, index) => {
              const local = clamp(galleryStep - index);
              const waiting = clamp(index - galleryStep);
              const hasPassed = galleryStep > index + 1;
              const depth = clamp(galleryStep - index - 1);
              const scale = 1.18 - local * 0.28 - depth * 0.08 + waiting * 0.04;
              const y = waiting * 110 - local * 24 - depth * 92;
              const opacity = galleryStep < index - 0.18 ? 0 : hasPassed ? 0.55 - depth * 0.18 : 1;
              const rotate = (index - 1) * 2.5 - local * 1.5;

              return (
                <figure
                  key={src}
                  className="bbr-guests__card"
                  style={{
                    opacity,
                    zIndex: guestImages.length + index,
                    transform: `translate3d(0, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                  }}
                >
                  <img src={src} alt={`Guest experience ${index + 1}`} />
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bbr-testimonials">
        <div className="bbr-section-heading">
          <p>WHAT THEY SAY</p>
          <h2>Luxury that lingers.</h2>
        </div>
        <div className="bbr-testimonials__carousel" aria-label="Guest testimonials">
          <div
            className="bbr-testimonials__track"
            style={{ transform: `translate3d(-${activeTestimonial * 100}%, 0, 0)` }}
          >
            {testimonials.map((item, index) => (
              <article className="bbr-testimonial" key={item.quote} aria-hidden={activeTestimonial !== index}>
                <figure className="bbr-testimonial__image">
                  <img src={item.image} alt={`Guest testimonial ${index + 1}`} />
                </figure>
                <blockquote>{item.quote}</blockquote>
              </article>
            ))}
          </div>
          <button
            className="bbr-testimonials__control bbr-testimonials__control--prev"
            type="button"
            aria-label="Previous testimonial"
            onClick={() => moveTestimonial(-1)}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="bbr-testimonials__control bbr-testimonials__control--next"
            type="button"
            aria-label="Next testimonial"
            onClick={() => moveTestimonial(1)}
          >
            <ChevronRight size={24} />
          </button>
          <div className="bbr-testimonials__dots" aria-label="Choose testimonial">
            {testimonials.map((item, index) => (
              <button
                key={item.quote}
                type="button"
                className={activeTestimonial === index ? 'is-active' : ''}
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => setActiveTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
