import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight, ArrowUp, ArrowUpRight, BedDouble, Building2, Check,
  ChevronLeft, ChevronRight, Droplets, Leaf, Mail, MapPin, Menu,
  PhoneCall, ShieldCheck, Trees, Users, Waves, X, Zap,
} from 'lucide-react';
import kileleshwaImage from './assets/property-kileleshwa.jpg';
import kilimaniImage from './assets/property-kilimani.jpg';
import lavingtonImage from './assets/property-lavington.jpg';
import interiorImage from './assets/feature-interior.jpg';
import neighborhoodImage from './assets/nairobi-neighborhood.jpg';
import emeraldLogo from './assets/emerald-bay-logo.png';
import towerImage from './assets/emerald-bay-tower.jpg';
import aerialImage from './assets/emerald-bay-aerial.jpg';
import lobbyImage from './assets/emerald-bay-lobby.jpg';
import gymImage from './assets/emerald-bay-gym.jpg';
import playAreaImage from './assets/emerald-bay-play-area.jpg';
import poolImage from './assets/emerald-bay-pool.jpg';

const gallery = [
  { image: towerImage, alt: 'Emerald Bay residential tower and landscaped grounds' },
  { image: interiorImage, alt: 'Bright contemporary apartment living area' },
  { image: gymImage, alt: 'Emerald Bay fitness and wellness room' },
  { image: playAreaImage, alt: 'Emerald Bay shaded children’s play area' },
  { image: lobbyImage, alt: 'Emerald Bay residential lobby entrance' },
  { image: poolImage, alt: 'Emerald Bay swimming pool' },
  { image: neighborhoodImage, alt: 'Green residential neighbourhood in Nairobi' },
];

const designFeatures = [
  { title: 'Vertical greening', detail: 'Layered curved balconies bring greenery to every residential floor.', icon: Leaf },
  { title: 'Family-oriented amenities', detail: 'A resort-style pool, shaded children’s play area and quiet courtyard garden.', icon: Users },
  { title: 'Fluid architectural form', detail: 'Flowing balcony lines create a distinctive high-rise silhouette.', icon: Building2 },
];

const residences = [
  {
    type: 'Studio residence',
    name: 'Compact Studio',
    detail: 'An efficient open-plan home with a private curved balcony, designed for singles and young professionals.',
    size: '33.20–41.45 m²',
    beds: 'Studio',
    image: interiorImage,
  },
  {
    type: 'One-bedroom residence',
    name: 'One-Bedroom Suite',
    detail: 'Defined living and sleeping zones with a generous balcony for natural light and fresh air.',
    size: '57.32–63.76 m²',
    beds: '1 bed · 1 bath',
    image: lavingtonImage,
  },
  {
    type: 'Two-bedroom family',
    name: 'Two-Bedroom Family Unit',
    detail: 'A family-friendly layout with separate bedrooms and an expansive curved balcony.',
    size: '79.44–89.62 m²',
    beds: '2 beds · 2 baths',
    image: kilimaniImage,
  },
];

const amenities = [
  { title: 'Swimming pool & sun terrace', detail: 'A resort-style leisure zone with a deck and tropical landscaping.', icon: Waves },
  { title: 'Shaded children’s play zone', detail: 'A sheltered podium-level space for children to play.', icon: Users },
  { title: 'Premium tower lobbies', detail: 'Elegant glass entrance lobbies welcome residents home.', icon: Building2 },
  { title: 'Inner courtyard garden', detail: 'A planted, sheltered space for conversation and relaxation.', icon: Trees },
  { title: 'Landscaped jogging trail', detail: 'A pedestrian route winding through the residential landscape.', icon: ArrowRight },
  { title: 'Vertical balcony gardens', detail: 'Balcony planting brings greenery up the full height of the tower.', icon: Leaf },
  { title: 'High-speed lifts', detail: 'Convenient vertical access throughout the development.', icon: Zap },
  { title: 'Backup power and water', detail: 'Essential backup supplies support everyday living.', icon: Droplets },
  { title: 'Secure parking', detail: '192 underground parking spaces for residents.', icon: ShieldCheck },
];

const planFacts = [
  ['Planned construction land area', '2,310.22 m²'],
  ['Total gross floor area', '30,762.40 m²'],
  ['Saleable residential area', '23,896.72 m²'],
  ['Floor area ratio', '10.42'],
  ['Building density', '53.26%'],
  ['Underground parking spaces', '192'],
];

export default function EmeraldBayPage() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Emerald Bay Residences | HGI Properties';

    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const createdDescription = !description;
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    const previousDescription = description.content;
    description.content = 'Discover Emerald Bay, a 346-unit high-rise residential community in Nairobi with curved green balconies, family amenities and thoughtfully planned homes.';

    return () => {
      document.title = previousTitle;
      if (createdDescription) description?.remove();
      else if (description) description.content = previousDescription;
    };
  }, []);

  function scrollGallery(direction: number) {
    galleryRef.current?.scrollBy({ left: direction * 260, behavior: 'smooth' });
  }

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setFormMessage('Your enquiry has not been sent because no submission service is connected. Please contact the sales team directly.');
    form.reset();
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main className="site-shell detail-page emerald-page" id="top">
      <header className="topbar">
        <div className="nav-inner">
          <a className="brand" href="/" aria-label="HGI Properties home" onClick={closeMenu}>
            <span className="brand-mark">HGI</span>
            <span className="brand-caption">Exceptional Developments.<br />Prime Nairobi Locations.</span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="emerald-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav id="emerald-navigation" className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            <a href="/">Home</a><a href="/#about">About Us</a><a className="active" href="/#developments" aria-current="page">Our Developments</a><a href="/#locations">Locations</a><a href="/#why-hgi">Why HGI</a><a href="/#contact">Contact</a>
            <a className="nav-cta" href="#emerald-enquiry" onClick={closeMenu}>Enquire now <ArrowRight size={12} /></a>
          </nav>
        </div>
      </header>

      <nav className="detail-breadcrumb container" aria-label="Breadcrumb">
        <a href="/">Home</a><ChevronRight size={11} /><a href="/#developments">Our Developments</a><ChevronRight size={11} /><span aria-current="page">Emerald Bay</span>
      </nav>

      <section className="emerald-hero" style={{ backgroundImage: `url(${towerImage})` }}>
        <div className="emerald-hero-shade" />
        <div className="container emerald-hero-content">
          <p className="detail-eyebrow">Emerald Bay residential project · Kenya</p>
          <h1>Emerald Bay</h1>
          <p className="emerald-hero-tagline">Curved balconies. Vertical green.</p>
          <p className="detail-lede">A sophisticated high-rise residential community designed for Nairobi’s modern families, with distinctive green terraces and resort-style shared spaces.</p>
          <div className="detail-hero-actions">
            <a className="button-gold" href="#emerald-residences">Explore residences <ArrowRight size={13} /></a>
            <a className="button-outline" href="#emerald-enquiry">Book a viewing <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </section>

      <section className="gallery-section emerald-gallery" aria-label="Emerald Bay photo gallery">
        <div className="container gallery-row">
          <button className="gallery-arrow" type="button" onClick={() => scrollGallery(-1)} aria-label="Show previous photos"><ChevronLeft size={18} /></button>
          <div className="gallery-track" ref={galleryRef} tabIndex={0} aria-label="Gallery photos; scroll horizontally">
            {gallery.map((photo, index) => (
              <button className="gallery-image" key={photo.alt} type="button" aria-label={`Photo ${index + 1}: ${photo.alt}`} onClick={() => {
                const node = galleryRef.current?.children[index] as HTMLElement | undefined;
                node?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
              }}>
                <img src={photo.image} alt={photo.alt} loading={index ? 'lazy' : 'eager'} />
              </button>
            ))}
          </div>
          <button className="gallery-arrow" type="button" onClick={() => scrollGallery(1)} aria-label="Show next photos"><ChevronRight size={18} /></button>
        </div>
      </section>

      <section className="emerald-overview" id="emerald-project">
        <div className="container">
          <div className="emerald-overview-grid">
            <div className="overview-copy">
              <p className="section-label">Project overview</p>
              <h2>Curved Balcony Form, Vertical Living Garden</h2>
              <p>Emerald Bay’s flowing balconies create layered vertical green terraces. A resort-style swimming pool, shaded children’s play area, intimate courtyards and elegant lobbies bring a premium residential experience to Nairobi.</p>
            </div>
            <div className="emerald-stat-grid" aria-label="Emerald Bay project facts">
              <div><Building2 size={20} /><strong>346</strong><span>Total units</span></div>
              <div><ArrowUpRight size={20} /><strong>G+17F</strong><span>Tower height</span></div>
              <div><MapPin size={20} /><strong>2,310 m²</strong><span>Site area</span></div>
              <div><Check size={20} /><strong>192</strong><span>Parking bays</span></div>
            </div>
          </div>

          <div className="emerald-detail-grid">
            <div className="emerald-features">
              <p className="section-label">Design philosophy</p>
              <h2>Made for modern city life.</h2>
              <div className="emerald-design-list">
                {designFeatures.map(({ title, detail, icon: Icon }) => (
                  <article className="emerald-design-item" key={title}>
                    <span className="emerald-icon"><Icon size={18} /></span>
                    <div><h3>{title}</h3><p>{detail}</p></div>
                  </article>
                ))}
              </div>
            </div>
            <figure className="emerald-feature-photo">
              <img src={interiorImage} alt="Warm contemporary apartment interior with balcony access" loading="lazy" />
              <figcaption>Bright modern living · Nairobi</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="emerald-masterplan" id="emerald-masterplan">
        <div className="container emerald-masterplan-grid">
          <div>
            <p className="section-label">Master plan</p>
            <h2>Compact site.<br />Layered community space.</h2>
            <p className="emerald-section-copy">Vehicle traffic is separated underground, while the podium creates shaded play spaces and pedestrian courtyards. A swimming pool leisure zone forms the heart of the community.</p>
            <div className="emerald-plan-table">
              {planFacts.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
            </div>
          </div>
          <figure className="emerald-plan-photo">
            <img src={aerialImage} alt="Aerial view of Emerald Bay’s residential tower and landscaped grounds" loading="lazy" />
            <figcaption>Landscaped shared spaces</figcaption>
          </figure>
        </div>
      </section>

      <section className="emerald-residences" id="emerald-residences">
        <div className="container">
          <div className="emerald-section-heading">
            <div><p className="section-label">The residences</p><h2>Bright, considered homes.</h2></div>
            <p>Choose from thoughtfully planned studio, one-bedroom and two-bedroom homes.</p>
          </div>
          <div className="emerald-residence-grid">
            {residences.map((residence) => (
              <article className="emerald-residence-card" key={residence.name}>
                <img src={residence.image} alt={`${residence.name} interior`} loading="lazy" />
                <div className="emerald-residence-body">
                  <p className="section-label">{residence.type}</p>
                  <h3>{residence.name}</h3>
                  <p>{residence.detail}</p>
                  <div className="emerald-residence-meta"><span><MapPin size={13} />{residence.size}</span><span><BedDouble size={13} />{residence.beds}</span></div>
                  <a className="emerald-text-link" href="#emerald-enquiry">Enquire about this home <ArrowRight size={12} /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="emerald-amenities" id="emerald-amenities">
        <div className="container">
          <div className="emerald-section-heading">
            <div><p className="section-label">Community amenities</p><h2>Resort-style shared living.</h2></div>
            <p>Shared facilities for relaxation, play and everyday convenience.</p>
          </div>
          <div className="emerald-amenity-grid">
            {amenities.map(({ title, detail, icon: Icon }) => (
              <article className="emerald-amenity-card" key={title}>
                <span className="emerald-icon"><Icon size={17} /></span>
                <div><h3>{title}</h3><p>{detail}</p></div>
              </article>
            ))}
          </div>
          <div className="emerald-gallery-grid">
            <figure><img src={poolImage} alt="Emerald Bay swimming pool and sun terrace" loading="lazy" /><figcaption>Pool & sun terrace</figcaption></figure>
            <figure><img src={playAreaImage} alt="Emerald Bay shaded children’s play area" loading="lazy" /><figcaption>Space for play</figcaption></figure>
            <figure><img src={gymImage} alt="Emerald Bay fitness and wellness room" loading="lazy" /><figcaption>Fitness & wellbeing</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="emerald-contact" id="emerald-enquiry" style={{ backgroundImage: `url(${lobbyImage})` }}>
        <div className="container emerald-contact-grid">
          <div className="emerald-contact-copy">
            <img className="emerald-project-logo" src={emeraldLogo} alt="Emerald Bay" />
            <p className="section-label">Private viewing</p>
            <h2>Schedule a private viewing.</h2>
            <p>Request the project brochure, residence details and a one-to-one viewing with the Emerald Bay sales team.</p>
            <a href="mailto:info@emeraldbay-nairobi.com"><span className="emerald-icon"><Mail size={17} /></span>info@emeraldbay-nairobi.com</a>
            <a href="tel:+254700111222"><span className="emerald-icon"><PhoneCall size={17} /></span>+254 700 111 222</a>
            <a href="https://www.google.com/maps/search/?api=1&query=Nairobi%2C+Kenya" target="_blank" rel="noreferrer"><span className="emerald-icon"><MapPin size={17} /></span>Nairobi, Kenya <ArrowUpRight size={12} /></a>
          </div>
          <form className="emerald-form" onSubmit={submitEnquiry}>
            <div className="emerald-form-row">
              <label>Full name<input name="name" autoComplete="name" required /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
            </div>
            <div className="emerald-form-row">
              <label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label>
              <label>Residence of interest
                <select name="residence" defaultValue="" required>
                  <option value="" disabled>Select a home type</option>
                  <option>Studio Residence</option>
                  <option>One-Bedroom Suite</option>
                  <option>Two-Bedroom Family Unit</option>
                </select>
              </label>
            </div>
            <label>Message<textarea name="message" rows={3} placeholder="Tell us how we can help." /></label>
            <button className="button-gold" type="submit">Request a private viewing <ArrowRight size={13} /></button>
            {formMessage && <p className="emerald-form-message" role="status">{formMessage}</p>}
          </form>
        </div>
      </section>

      <footer className="emerald-footer">
        <div className="container emerald-footer-inner">
          <a className="brand" href="/" aria-label="HGI Properties home">
            <span className="brand-mark">HGI</span>
            <span className="brand-caption">Exceptional Developments.<br />Prime Nairobi Locations.</span>
          </a>
          <div className="emerald-footer-links"><a href="#emerald-project">Overview</a><a href="#emerald-residences">Residences</a><a href="#emerald-amenities">Amenities</a><a href="#emerald-enquiry">Contact</a></div>
          <span>© 2026 HGI Properties. All rights reserved.</span>
        </div>
      </footer>
      <a className="emerald-scroll-top" href="#top" aria-label="Scroll to page top"><ArrowUp size={16} /></a>
    </main>
  );
}
