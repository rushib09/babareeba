import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Star } from 'lucide-react';
import './MenuPage.css';

const CATEGORIES = ['All', 'Signature', 'Classic', 'Mocktails', 'Spirits', 'Wine & Champagne', 'Bites'];

const MENU_ITEMS = [
  /* Signature Cocktails */
  { name: 'Reeba Royale',     category: 'Signature', price: '₹ 950',  tag: 'Bestseller', desc: 'Aged rum, passion fruit, cardamom bitters, rose water, edible gold dust' },
  { name: 'Midnight Ember',   category: 'Signature', price: '₹ 1100', tag: "Chef's Pick", desc: 'Mezcal, dark cherry, activated charcoal syrup, flamed orange peel' },
  { name: 'The Velvet Hour',  category: 'Signature', price: '₹ 1050', tag: 'Popular', desc: 'Butterfly pea gin, elderflower tonic, lychee foam, crystallised violet' },
  { name: 'BBR Old Fashioned',category: 'Signature', price: '₹ 1200', tag: 'Premium', desc: 'Single-barrel bourbon, house-made demerara, Angostura & mole bitters, palo santo smoke' },
  { name: 'Saffron Sling',    category: 'Signature', price: '₹ 900',  tag: 'New', desc: 'Hendricks gin, saffron cordial, cucumber, tonic, dried rose petals' },
  { name: 'Spiced Paradise',  category: 'Signature', price: '₹ 950',  tag: '', desc: 'White rum, mango, star anise, black pepper, fresh lime, coconut water' },
  /* Classic */
  { name: 'Negroni',          category: 'Classic', price: '₹ 800',  tag: '', desc: 'Tanqueray gin, Campari, sweet vermouth, orange twist' },
  { name: 'Manhattan',        category: 'Classic', price: '₹ 850',  tag: '', desc: 'Rye whiskey, sweet vermouth, Angostura bitters, Luxardo cherry' },
  { name: 'Espresso Martini', category: 'Classic', price: '₹ 800',  tag: 'Popular', desc: 'Vodka, Kahlúa, fresh espresso, coffee foam' },
  { name: 'Gold Rush',        category: 'Classic', price: '₹ 900',  tag: 'Bestseller', desc: 'Bulleit bourbon, honey syrup, fresh lemon, turmeric dust' },
  { name: 'Aperol Spritz',    category: 'Classic', price: '₹ 750',  tag: '', desc: 'Aperol, Prosecco, soda, fresh orange' },
  { name: 'Margarita',        category: 'Classic', price: '₹ 800',  tag: '', desc: 'Patron silver, Cointreau, fresh lime, tajín rim' },
  /* Mocktails */
  { name: 'Sunrise Bloom',    category: 'Mocktails', price: '₹ 550', tag: 'Popular', desc: 'Butterfly pea flower, lemon, elderflower, soda, edible flowers' },
  { name: 'Garden Mule',      category: 'Mocktails', price: '₹ 500', tag: '', desc: 'Cucumber, mint, ginger beer, fresh lime, basil' },
  { name: 'Berry Noir',       category: 'Mocktails', price: '₹ 580', tag: '', desc: 'Blackberry, raspberry, rose water, sparkling water, dried violet' },
  { name: 'Golden Sunset',    category: 'Mocktails', price: '₹ 520', tag: '', desc: 'Mango, turmeric, ginger, honey, yuzu, soda' },
  /* Spirits */
  { name: 'Glenfiddich 18',   category: 'Spirits', price: '₹ 1400', tag: 'Premium', desc: '18-year-old Speyside single malt, served neat or on the rocks' },
  { name: 'Patron XO Café',   category: 'Spirits', price: '₹ 950',  tag: '', desc: 'Coffee-infused tequila liqueur, smooth and rich' },
  { name: 'Hennessy VSOP',    category: 'Spirits', price: '₹ 1200', tag: '', desc: 'Cognac with dried fruit, vanilla and spice notes' },
  { name: 'Monkey Shoulder',  category: 'Spirits', price: '₹ 800',  tag: 'Popular', desc: 'Blended Scotch malt, honey, vanilla, spice' },
  /* Wine */
  { name: 'Moët & Chandon',   category: 'Wine & Champagne', price: '₹ 4500', tag: 'Bottle', desc: 'Classic French Champagne, crisp and elegant with fine bubbles' },
  { name: 'Whispering Angel', category: 'Wine & Champagne', price: '₹ 950',  tag: 'Glass', desc: 'Provençal rosé, pale salmon, fresh strawberry and peach' },
  { name: 'Cloudy Bay Sauv.', category: 'Wine & Champagne', price: '₹ 900',  tag: 'Glass', desc: 'New Zealand Sauvignon Blanc, tropical citrus, crisp finish' },
  /* Bites */
  { name: 'Truffle Arancini',         category: 'Bites', price: '₹ 650', tag: 'Veg', desc: 'Crispy risotto balls with black truffle, parmesan aioli' },
  { name: 'Lobster Sliders',          category: 'Bites', price: '₹ 1100', tag: '', desc: 'Maine lobster, saffron mayo, micro greens, brioche bun' },
  { name: 'Wagyu Beef Tartare',       category: 'Bites', price: '₹ 1400', tag: 'New', desc: 'A5 Wagyu, Dijon, capers, egg yolk, crostini, truffle oil' },
  { name: 'Cheese & Charcuterie',    category: 'Bites', price: '₹ 1800', tag: 'For 2', desc: 'Curated board of 5 artisan cheeses, cured meats, honeycomb, crackers' },
];

export default function MenuPage() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(i => i.category === active);

  return (
    <div className="menu-page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="section-label section-label--center">Curated For You</div>
        <h1 className="page-hero__title">Our Menu</h1>
        <p className="page-hero__subtitle">
          Premium cocktails, rare spirits & artisanal bites
        </p>
        <div className="gold-divider" style={{ margin: '1.5rem auto 0' }} />
      </div>

      {/* PDF Download Banner */}
      <div className="menu-page__pdf-strip">
        <div className="container">
          <div className="menu-page__pdf-inner">
            <div>
              <p className="menu-page__pdf-title">Full Menu PDFs</p>
              <p className="menu-page__pdf-sub">Download the complete cocktail & dining menu</p>
            </div>
            <div className="menu-page__pdf-btns">
              <a
                href="https://www.babareeba.club/assets/Babareeba%20Cocktail%20Menu%20For%20Apps-CvxkK1IG.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                id="cocktail-menu-pdf"
              >
                <Download size={15} /> Cocktail Menu
              </a>
              <a
                href="https://www.babareeba.club/assets/BBR%20MENU%20(FIN).-Ba0QIiNr.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                id="full-menu-pdf"
              >
                <Download size={15} /> Full Menu
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="section">
        <div className="container">
          <div className="menu-page__tabs" role="tablist">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                id={`tab-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={`menu-page__tab ${active === cat ? 'menu-page__tab--active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="menu-page__grid">
            {filtered.map((item, i) => (
              <div
                key={`${item.name}-${i}`}
                className="menu-item-card"
                style={{ animationDelay: `${(i % 12) * 0.05}s` }}
              >
                <div className="menu-item-card__top">
                  <div>
                    <span className="menu-item-card__cat">{item.category}</span>
                    <h3 className="menu-item-card__name">{item.name}</h3>
                  </div>
                  <div className="menu-item-card__right">
                    <span className="menu-item-card__price">{item.price}</span>
                    {item.tag && (
                      <span className="menu-item-card__tag">{item.tag}</span>
                    )}
                  </div>
                </div>
                <p className="menu-item-card__desc">{item.desc}</p>
                <div className="menu-item-card__stars">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={10} fill="currentColor" className="text-gold" />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/contact" id="menu-book-btn" className="btn btn-primary">
              Book a Table to Experience It <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
