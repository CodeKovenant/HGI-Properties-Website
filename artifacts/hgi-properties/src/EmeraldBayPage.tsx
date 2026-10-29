import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight, ArrowUp, ArrowUpRight, BedDouble, Building2, Check,
  ChevronDown, ChevronLeft, ChevronRight, Droplets, Leaf, Mail, MapPin, Menu,
  PhoneCall, ShieldCheck, Trees, Users, Waves, X, Zap,
} from 'lucide-react';
import brandLogo from './assets/hgi-logo.jpeg';
import towerImage from './assets/emerald-bay-tower.webp';
import gardenImage from './assets/emerald-bay-garden.webp';
import lobbyImage from './assets/emerald-bay-lobby.webp';
import gymImage from './assets/emerald-bay-gym.webp';
import playAreaImage from './assets/emerald-bay-play-area.webp';
import poolImage from './assets/emerald-bay-pool.webp';
import entranceImage from './assets/emerald-bay-main-entrance.webp';
import signatureEntranceImage from './assets/emerald-bay-signature-entrance.webp';
import podiumLobbyImage from './assets/emerald-bay-podium-lobby.webp';
import lobbyCourtyardImage from './assets/emerald-bay-lobby-courtyard.webp';
import lobbyEntryImage from './assets/emerald-bay-lobby-entry.webp';
import receptionImage from './assets/emerald-bay-reception.webp';
import serviceDeskImage from './assets/emerald-bay-service-desk.webp';
import poolTerraceImage from './assets/emerald-bay-pool-terrace.webp';
import poolTowerImage from './assets/emerald-bay-pool-tower.webp';
import yogaImage from './assets/emerald-bay-yoga.webp';
import a1GuestBathroomImage from './assets/emerald-bay-a1-guest-bathroom.webp';
import a1LivingRoomImage from './assets/emerald-bay-a1-living-room.webp';
import a2BedroomImage from './assets/emerald-bay-a2-bedroom.webp';
import a2BathroomImage from './assets/emerald-bay-a2-bathroom.webp';
import a2LivingRoomImage from './assets/emerald-bay-a2-living-room.webp';
import a3BedroomImage from './assets/emerald-bay-a3-bedroom.webp';
import a3LivingRoomImage from './assets/emerald-bay-a3-living-room.webp';
import a4InteriorImage from './assets/emerald-bay-a4-interior.webp';
import a5BedroomImage from './assets/emerald-bay-a5-bedroom.webp';
import a5LivingRoomImage from './assets/emerald-bay-a5-living-room.webp';
import a6BedroomImage from './assets/emerald-bay-a6-bedroom.webp';
import a6LivingRoomImage from './assets/emerald-bay-a6-living-room.webp';
import a1EnsuiteBathroomImage from './assets/emerald-bay-a1-ensuite-bathroom.webp';
import a1BedroomImage from './assets/emerald-bay-a1-bedroom.webp';
import balconyImage from './assets/emerald-bay-balcony.webp';
import balconyDetailImage from './assets/emerald-bay-balcony-detail.webp';
import diningBarImage from './assets/emerald-bay-dining-bar.webp';
import aerialViewImage from './assets/emerald-bay-aerial-view.webp';

const gallery = [
  { image: towerImage, alt: 'Emerald Bay residential tower and landscaped grounds' },
  { image: signatureEntranceImage, alt: 'Emerald Bay signature entrance and arrival court' },
  { image: entranceImage, alt: 'Emerald Bay building entrance' },
  { image: lobbyImage, alt: 'Bright Emerald Bay residential lobby' },
  { image: podiumLobbyImage, alt: 'Emerald Bay podium-level lobby and courtyard' },
  { image: lobbyCourtyardImage, alt: 'Lobby doors opening toward the landscaped courtyard' },
  { image: lobbyEntryImage, alt: 'Glass entrance to the Emerald Bay lobby' },
  { image: receptionImage, alt: 'Reception desk in the Emerald Bay lobby' },
  { image: serviceDeskImage, alt: 'Marble service counter in the lobby' },
  { image: gymImage, alt: 'Emerald Bay fitness room' },
  { image: yogaImage, alt: 'Emerald Bay wellness and yoga studio' },
  { image: playAreaImage, alt: 'Shaded children’s play area' },
  { image: poolImage, alt: 'Emerald Bay landscaped swimming pool' },
  { image: poolTerraceImage, alt: 'Pool terrace and lounge seating' },
  { image: poolTowerImage, alt: 'Pool beside the Emerald Bay residential tower' },
  { image: gardenImage, alt: 'Landscaped Emerald Bay courtyard garden' },
  { image: a1GuestBathroomImage, alt: 'A1 guest bathroom' },
  { image: a1LivingRoomImage, alt: 'A1 living room' },
  { image: a2BedroomImage, alt: 'A2 bedroom' },
  { image: a2BathroomImage, alt: 'A2 bathroom' },
  { image: a2LivingRoomImage, alt: 'A2 living room' },
  { image: a3BedroomImage, alt: 'A3 bedroom' },
  { image: a3LivingRoomImage, alt: 'A3 living room' },
  { image: a4InteriorImage, alt: 'A4 residence interior' },
  { image: a5BedroomImage, alt: 'A5 bedroom' },
  { image: a5LivingRoomImage, alt: 'A5 living room' },
  { image: a6BedroomImage, alt: 'A6 bedroom' },
  { image: a6LivingRoomImage, alt: 'A6 living room' },
  { image: a1EnsuiteBathroomImage, alt: 'A1 ensuite bathroom' },
  { image: a1BedroomImage, alt: 'A1 bedroom' },
  { image: balconyImage, alt: 'Balcony outlook over the landscaped grounds' },
  { image: balconyDetailImage, alt: 'Balcony detail with Emerald Bay’s curved architecture' },
  { image: diningBarImage, alt: 'Dining bar and lounge' },
  { image: aerialViewImage, alt: 'Aerial view of Emerald Bay and the surrounding grounds' },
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
  },
  {
    type: 'One-bedroom residence',
    name: 'One-Bedroom Suite',
    detail: 'Defined living and sleeping zones with a generous balcony for natural light and fresh air.',
    size: '57.32–63.76 m²',
    beds: '1 bed · 1 bath',
  },
  {
    type: 'Two-bedroom family',
    name: 'Two-Bedroom Family Unit',
    detail: 'A family-friendly layout with separate bedrooms and an expansive curved balcony.',
    size: '79.44–89.62 m²',
    beds: '2 beds · 2 baths',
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
    document.title = 'Emerald Bay | Smart Luxury Living - Nairobi Residential';

    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const createdDescription = !description;
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    const previousDescription = description.content;
    description.content = 'Discover Emerald Bay, a 346-unit high-rise residential community in Nairobi with curved green balconies, thoughtfully planned residences and resort-style amenities.';

    const updateNavigation = () => {
      document.getElementById('emerald-navbar')?.classList.toggle('nav-blur', window.scrollY > 24);
    };
    window.addEventListener('scroll', updateNavigation, { passive: true });
    updateNavigation();

    return () => {
      window.removeEventListener('scroll', updateNavigation);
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
      <header id="emerald-navbar" className="topbar">
        <div className="nav-inner">
          <a className="emerald-brand" href="#top" aria-label="Emerald Bay home" onClick={closeMenu}>
            <span className="emerald-brand-mark">EB</span>
            <span className="emerald-brand-copy"><strong>Emerald Bay</strong><small>SMART LIVING · NAIROBI</small></span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="emerald-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav id="emerald-navigation" className={'nav-links' + (menuOpen ? ' open' : '')} aria-label="Emerald Bay navigation">
            <a href="#emerald-project" onClick={closeMenu}>Project</a>
            <a href="#emerald-philosophy" onClick={closeMenu}>Philosophy</a>
            <a href="#emerald-masterplan" onClick={closeMenu}>Master plan</a>
            <a href="#emerald-residences" onClick={closeMenu}>Residences</a>
            <a href="#emerald-amenities" onClick={closeMenu}>Amenities</a>
            <a href="#emerald-gallery" onClick={closeMenu}>Gallery</a>
            <a href="#emerald-enquiry" onClick={closeMenu}>Contact</a>
            <a className="nav-cta" href="#emerald-enquiry" onClick={closeMenu}>Book viewing <ArrowRight size={12} /></a>
          </nav>
        </div>
      </header>

      <section className="emerald-hero" style={{ backgroundImage: "url(" + towerImage + ")" }}>
        <div className="emerald-hero-shade" aria-hidden="true" />
        <div className="container emerald-hero-content">
          <p className="detail-eyebrow">Emerald Bay residential project · Kenya</p>
          <h1>Emerald<br /><span>Bay</span></h1>
          <p className="emerald-hero-tagline">Curved balconies. Vertical green.</p>
          <p className="detail-lede">A sophisticated high-rise residential community designed for Nairobi’s modern families, with distinctive green terraces and resort-style shared spaces.</p>
          <div className="detail-hero-actions">
            <a className="button-gold" href="#emerald-residences">Explore residences <ArrowRight size={13} /></a>
            <a className="button-outline" href="#emerald-project">Discover project <ArrowUpRight size={13} /></a>
          </div>
        </div>
        <a className="emerald-scroll-indicator" href="#emerald-project"><span>Scroll to discover</span><ChevronDown size={16} /></a>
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

          <div className="emerald-detail-grid" id="emerald-philosophy">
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
              <img src={lobbyImage} alt="Emerald Bay residential lobby with natural light" loading="lazy" />
              <figcaption>Premium residential arrival spaces</figcaption>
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
            <img src={gardenImage} alt="Landscaped Emerald Bay courtyard garden" loading="lazy" />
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
          <div className="emerald-amenity-showcase">
            <figure><img src={poolImage} alt="Emerald Bay swimming pool and sun terrace" loading="lazy" /><figcaption><strong>Resort-style swimming pool</strong><span>A landscaped terrace for relaxed afternoons.</span></figcaption></figure>
            <figure><img src={playAreaImage} alt="Emerald Bay shaded children’s play area" loading="lazy" /><figcaption><strong>Shaded children’s play zone</strong><span>A sheltered podium-level space for play.</span></figcaption></figure>
          </div>
          <div className="emerald-amenity-grid">
            {amenities.map(({ title, detail, icon: Icon }) => (
              <article className="emerald-amenity-card" key={title}>
                <span className="emerald-icon"><Icon size={17} /></span>
                <div><h3>{title}</h3><p>{detail}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="emerald-gallery-section" id="emerald-gallery" aria-labelledby="emerald-gallery-heading">
        <div className="container">
          <div className="emerald-gallery-heading">
            <div><p className="section-label">06 / Project gallery</p><h2 id="emerald-gallery-heading">A closer look at Emerald Bay.</h2></div>
            <div className="emerald-gallery-controls">
              <button className="gallery-arrow" type="button" onClick={() => scrollGallery(-1)} aria-label="Show previous photos"><ChevronLeft size={18} /></button>
              <button className="gallery-arrow" type="button" onClick={() => scrollGallery(1)} aria-label="Show next photos"><ChevronRight size={18} /></button>
            </div>
          </div>
          <div className="emerald-gallery-track" ref={galleryRef} tabIndex={0} aria-label="Emerald Bay photos; scroll horizontally">
            {gallery.map((photo, index) => (
              <button className="emerald-gallery-photo" key={photo.alt} type="button" aria-label={'Photo ' + (index + 1) + ': ' + photo.alt} onClick={() => {
                const node = galleryRef.current?.children[index] as HTMLElement | undefined;
                node?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
              }}>
                <img src={photo.image} alt={photo.alt} loading={index ? 'lazy' : 'eager'} />
                <span>{photo.alt}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="emerald-contact" id="emerald-enquiry" style={{ backgroundImage: `url(${lobbyImage})` }}>
        <div className="container emerald-contact-grid">
          <div className="emerald-contact-copy">
            <p className="section-label">Private viewing</p>
            <h2>Schedule a private viewing.</h2>
            <p>Request the project brochure, residence details and a one-to-one viewing with the Emerald Bay sales team.</p>
            <a href="mailto:info@hgiproperties.co.ke"><span className="emerald-icon"><Mail size={17} /></span>info@hgiproperties.co.ke</a>
            <a href="tel:+254140333666"><span className="emerald-icon"><PhoneCall size={17} /></span>+254 140 333 666</a>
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
            <img className="brand-logo" src={brandLogo} alt="HGI Properties Ltd" />
          </a>
          <div className="emerald-footer-links"><a href="#emerald-project">Project</a><a href="#emerald-philosophy">Philosophy</a><a href="#emerald-masterplan">Master plan</a><a href="#emerald-residences">Residences</a><a href="#emerald-amenities">Amenities</a><a href="#emerald-gallery">Gallery</a><a href="#emerald-enquiry">Contact</a></div>
          <span>© 2026 HGI Properties. All rights reserved.</span>
        </div>
      </footer>
      <a className="emerald-scroll-top" href="#top" aria-label="Scroll to page top"><ArrowUp size={16} /></a>
    </main>
  );
}
