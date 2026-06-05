import { useState, useEffect, useRef } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import './GalleryPage.css';

const GALLERY_ITEMS = [
  { id: 1, src: '/hero_background.png',    alt: 'Lounge interior overview',     cat: 'Interior',   span: 'wide' },
  { id: 2, src: '/gallery_2.png',          alt: 'Bartender crafting cocktail',  cat: 'Bar',        span: 'normal' },
  { id: 3, src: '/gallery_3.png',          alt: 'Live jazz performance',         cat: 'Events',     span: 'normal' },
  { id: 4, src: '/about_bar.png',          alt: 'Premium bar setup',            cat: 'Bar',        span: 'tall' },
  { id: 5, src: '/cocktails_featured.png', alt: 'Signature cocktails display',  cat: 'Cocktails',  span: 'normal' },
  { id: 6, src: '/gallery_1.png',          alt: 'VIP lounge seating',           cat: 'Interior',   span: 'wide' },
  { id: 7, src: '/gallery_2.png',          alt: 'Cocktail preparation close-up', cat: 'Cocktails', span: 'normal' },
  { id: 8, src: '/gallery_3.png',          alt: 'Evening event atmosphere',     cat: 'Events',     span: 'normal' },
  { id: 9, src: '/hero_background.png',    alt: 'Ambiance shot',                cat: 'Interior',   span: 'normal' },
];

const CATS = ['All', 'Interior', 'Bar', 'Cocktails', 'Events'];

export default function GalleryPage() {
  const [active,   setActive]   = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const gridRef = useRef(null);
  const carouselRef = useRef(null);

  const filtered = active === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.cat === active);

  // Scroll-triggered zoom animation
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const scrollProgress = 1 - (entry.boundingClientRect.top / window.innerHeight);
        const scale = Math.max(0.85, 1 - scrollProgress * 0.15);
        if (entry.target.querySelector('img')) {
          entry.target.style.transform = `scale(${scale})`;
        }
      });
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] });

    const items = gridRef.current?.querySelectorAll('.gallery-page__item');
    items?.forEach(item => observer.observe(item));
    return () => items?.forEach(item => observer.unobserve(item));
  }, [filtered]);

  // Carousel auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex(prev => (prev + 1) % GALLERY_ITEMS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const openLightbox  = item => setLightbox(item);
  const closeLightbox = ()   => setLightbox(null);

  const prev = () => {
    const idx = filtered.findIndex(i => i.id === lightbox.id);
    setLightbox(filtered[(idx - 1 + filtered.length) % filtered.length]);
  };
  const next = () => {
    const idx = filtered.findIndex(i => i.id === lightbox.id);
    setLightbox(filtered[(idx + 1) % filtered.length]);
  };

  return (
    <div className="gallery-page">
      <div className="page-hero">
        <div className="section-label section-label--center">Visual Story</div>
        <h1 className="page-hero__title">Gallery</h1>
        <p className="page-hero__subtitle">Step inside the world of BA BA REEBA</p>
        <div className="gold-divider" style={{ margin: '1.5rem auto 0' }} />
      </div>

      <div className="section">
        <div className="container--wide">
          {/* Category Filter */}
          <div className="gallery-page__filters">
            {CATS.map(cat => (
              <button
                key={cat}
                id={`gallery-filter-${cat.toLowerCase()}`}
                onClick={() => setActive(cat)}
                className={`gallery-page__filter-btn ${active === cat ? 'gallery-page__filter-btn--active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style Grid */}
          <div className="gallery-page__grid" ref={gridRef}>
            {filtered.map((item, i) => (
              <div
                key={`${item.id}-${active}`}
                className={`gallery-page__item gallery-page__item--${item.span}`}
                onClick={() => openLightbox(item)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && openLightbox(item)}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <div className="gallery-page__item-overlay">
                  <ZoomIn size={28} className="gallery-page__zoom-icon" />
                  <span className="gallery-page__item-cat">{item.cat}</span>
                  <p className="gallery-page__item-alt">{item.alt}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Carousel Section */}
          <div className="carousel-section">
            <div className="section-label">Featured Images</div>
            <div className="carousel-container" ref={carouselRef}>
              <button
                className="carousel-nav carousel-nav--prev"
                onClick={() => setCarouselIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
                aria-label="Previous slide"
              >
                <ChevronLeft size={28} />
              </button>
              
              <div className="carousel-track">
                {GALLERY_ITEMS.map((item, idx) => (
                  <div
                    key={`carousel-${idx}`}
                    className={`carousel-slide ${idx === carouselIndex ? 'carousel-slide--active' : ''}`}
                  >
                    <img src={item.src} alt={item.alt} loading="lazy" />
                    <div className="carousel-caption">
                      <span className="carousel-cat">{item.cat}</span>
                      <p>{item.alt}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                className="carousel-nav carousel-nav--next"
                onClick={() => setCarouselIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)}
                aria-label="Next slide"
              >
                <ChevronRight size={28} />
              </button>
            </div>

            {/* Carousel Indicators */}
            <div className="carousel-indicators">
              {GALLERY_ITEMS.map((_, idx) => (
                <button
                  key={`indicator-${idx}`}
                  className={`carousel-dot ${idx === carouselIndex ? 'carousel-dot--active' : ''}`}
                  onClick={() => setCarouselIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={closeLightbox} role="dialog" aria-modal="true">
          <button
            id="lightbox-close"
            className="lightbox__close"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <X size={22} />
          </button>
          <button
            id="lightbox-prev"
            className="lightbox__nav lightbox__nav--prev"
            onClick={e => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
          >
            ‹
          </button>
          <div className="lightbox__img-wrap" onClick={e => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} />
            <p className="lightbox__caption">{lightbox.alt}</p>
          </div>
          <button
            id="lightbox-next"
            className="lightbox__nav lightbox__nav--next"
            onClick={e => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
