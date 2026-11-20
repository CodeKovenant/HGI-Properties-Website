import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight, ArrowUp, ArrowUpRight, BedDouble, Building2, Check,
  ChevronRight, Droplets, Leaf, MapPin, Menu,
  ShieldCheck, Trees, Users, Waves, X, Zap,
} from 'lucide-react';
import DevelopmentEnquiry from './DevelopmentEnquiry';
import DevelopmentGallery from './DevelopmentGallery';
import brandLogo from './assets/hgi-logo.jpeg';
import towerImage from './assets/emerald-bay-tower.jpg';
import emeraldBayVideo from './assets/emerald-bay-video.mp4';
import gardenImage from './assets/emerald-bay-aerial.jpg';
import lobbyImage from './assets/emerald-bay-lobby.jpg';
import gymImage from './assets/emerald-bay-gym.jpg';
import playAreaImage from './assets/emerald-bay-play-area.jpg';
import poolImage from './assets/emerald-bay-pool.jpg';
import signatureEntranceImage from './assets/emerald-bay-signature-entrance.webp';
import lobbyEntryImage from './assets/emerald-bay-lobby-entry.webp';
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
  { image: balconyImage, alt: 'Emerald Bay private balcony overlooking the landscaped grounds' },
  { image: lobbyImage, alt: 'Bright Emerald Bay residential lobby' },
  { image: serviceDeskImage, alt: 'Emerald Bay podium lobby service desk' },
  { image: gardenImage, alt: 'Emerald Bay residential garden and surrounding grounds' },
  { image: lobbyEntryImage, alt: 'Glass entrance to the Emerald Bay lobby' },
  { image: lobbyImage, alt: 'Reception lounge in the Emerald Bay lobby' },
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
    image: a1LivingRoomImage,
  },
  {
    type: 'One-bedroom residence',
    name: 'One-Bedroom Suite',
    detail: 'Defined living and sleeping zones with a generous balcony for natural light and fresh air.',
    size: '57.32–63.76 m²',
    beds: '1 bed · 1 bath',
    image: a2LivingRoomImage,
  },
  {
    type: 'Two-bedroom family',
    name: 'Two-Bedroom Family Unit',
    detail: 'A family-friendly layout with separate bedrooms and an expansive curved balcony.',
    size: '79.44–89.62 m²',
    beds: '2 beds · 2 baths',
    image: a3LivingRoomImage,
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [selectedResidence, setSelectedResidence] = useState('');
  const [activeSection, setActiveSection] = useState('emerald-project');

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

    return () => {
      document.title = previousTitle;
      if (createdDescription) description?.remove();
      else if (description) description.content = previousDescription;
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['emerald-project', 'emerald-philosophy', 'emerald-masterplan', 'emerald-residences', 'emerald-amenities', 'emerald-gallery', 'emerald-enquiry'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter((section): section is HTMLElement => !!section);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.15, 0.35] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setFormMessage('Your enquiry has not been sent because no submission service is connected. Please contact the sales team directly.');
    form.reset();
    setSelectedResidence('');
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main className="site-shell detail-page emerald-page" id="top">
      <header className="topbar">
        <div className="nav-inner">
          <a className="brand" href="/" aria-label="HGI Properties home" onClick={closeMenu}>
            <img className="brand-logo" src={brandLogo} alt="HGI Properties Ltd" />
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="emerald-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav id="emerald-navigation" className={'nav-links' + (menuOpen ? ' open' : '')} aria-label="Main navigation">
            <a href="/">Home</a>
            <a href="/#featured">About</a>
            <a className="active" href="/#developments" aria-current="page">Our Developments</a>
            <a href="/#locations">Locations</a>
            <a href="/#contact">Contact</a>
            <a className="nav-cta" href="#emerald-enquiry" onClick={closeMenu}>Book a viewing <ArrowRight size={12} /></a>
          </nav>
        </div>
      </header>

      <nav className="detail-breadcrumb container" aria-label="Breadcrumb">
        <a href="/">Home</a><ChevronRight size={11} /><a href="/#developments">Our Developments</a><ChevronRight size={11} /><span aria-current="page">Emerald Bay Residences</span>
      </nav>

      <section className="detail-hero emerald-detail-hero" style={{ backgroundImage: `url(${towerImage})` }}>
        <div className="detail-hero-shade" />
        <div className="container detail-hero-content">
          <a className="back-link" href="/#developments"><ArrowUpRight size={13} /> All developments</a>
          <p className="detail-eyebrow">Residential Development</p>
          <h1>Emerald Bay Residences</h1>
          <p className="detail-location"><MapPin size={14} /> Nairobi, Kenya</p>
          <p className="detail-lede">A sophisticated high-rise residential community designed for Nairobi’s modern families, with distinctive green terraces and resort-style shared spaces.</p>
          <div className="detail-hero-actions">
            <a className="button-gold" href="#emerald-residences">Explore residences <ArrowRight size={13} /></a>
            <a className="button-outline" href="#emerald-enquiry">Book a viewing <ArrowRight size={13} /></a>
          </div>
        </div>
      </section>

      <div id="emerald-gallery"><DevelopmentGallery photos={gallery} label="Emerald Bay photo gallery" /></div>

      <nav className="property-section-nav" aria-label="On this page">
        <div className="container property-section-nav-inner">
          <span className="property-nav-title">Emerald Bay</span>
          <div className="property-nav-links">
            {[
              ['emerald-project', 'Overview'],
              ['emerald-philosophy', 'Design & amenities'],
              ['emerald-masterplan', 'Master plan'],
              ['emerald-residences', 'Residences'],
              ['emerald-gallery', 'Gallery'],
              ['emerald-enquiry', 'Viewing'],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>
            ))}
          </div>
        </div>
      </nav>

      <section className="detail-overview emerald-overview" id="emerald-project">
        <div className="container">
          <div className="overview-grid emerald-overview-grid">
            <div className="overview-copy">
              <p className="section-label">Project overview</p>
              <h2>Curved Balcony Form, Vertical Living Garden</h2>
              <p>Emerald Bay’s flowing balconies create layered vertical green terraces. A resort-style swimming pool, shaded children’s play area, intimate courtyards and elegant lobbies bring a premium residential experience to Nairobi.</p>
            </div>
            <div className="fact-strip emerald-stat-grid" aria-label="Emerald Bay project facts">
              <div><Building2 size={20} /><strong>346</strong><span>Total units</span></div>
              <div><ArrowUpRight size={20} /><strong>G+17F</strong><span>Tower height</span></div>
              <div><MapPin size={20} /><strong>2,310 m²</strong><span>Site area</span></div>
              <div><Check size={20} /><strong>192</strong><span>Parking bays</span></div>
            </div>
          </div>

          <div className="design-section emerald-detail-grid" id="emerald-philosophy">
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
            <figure className="emerald-feature-video">
              <video src={emeraldBayVideo} controls playsInline preload="metadata" aria-label="Emerald Bay property video" />
            </figure>
          </div>
        </div>
      </section>

      <section className="connectivity-section emerald-masterplan" id="emerald-masterplan">
        <div className="container connectivity-grid emerald-masterplan-grid">
          <div>
            <p className="section-label">Master plan</p>
            <h2>Compact site.<br />Layered community space.</h2>
            <p className="emerald-section-copy">Vehicle traffic is separated underground, while the podium creates shaded play spaces and pedestrian courtyards. A swimming pool leisure zone forms the heart of the community.</p>
            <a className="map-link" href="#emerald-enquiry">Ask about the master plan <ArrowRight size={13} /></a>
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

      <section className="apartment-section emerald-residences" id="emerald-residences">
        <div className="container">
          <div className="apartment-heading emerald-section-heading">
            <div><p className="section-label">The residences</p><h2>Bright, considered homes.</h2></div>
            <p>Choose from thoughtfully planned studio, one-bedroom and two-bedroom homes.</p>
          </div>
          <div className="apartment-grid emerald-residence-grid">
            {residences.map((residence) => (
              <article className="apartment-card emerald-residence-card" key={residence.name}>
                <img src={residence.image} alt={`${residence.name} interior`} loading="lazy" />
                <div className="apartment-card-copy emerald-residence-body">
                  <p className="section-label">{residence.type}</p>
                  <h3>{residence.name}</h3>
                  <p>{residence.detail}</p>
                  <p className="apartment-meta"><span><MapPin size={13} /> {residence.size}</span><span><BedDouble size={13} /> {residence.beds}</span></p>
                  <button className="apartment-link" type="button" onClick={() => { setSelectedResidence(residence.name); document.getElementById('emerald-enquiry')?.scrollIntoView({ behavior: 'smooth' }); }}>Enquire about this home <ArrowRight size={12} /></button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="design-section emerald-amenities" id="emerald-amenities">
        <div className="container">
          <div className="amenities-heading emerald-section-heading">
            <div><p className="section-label">Community amenities</p><h2>Resort-style shared living.</h2></div>
            <p>Shared facilities for relaxation, play and everyday convenience.</p>
          </div>
          <div className="emerald-amenity-showcase">
            <figure><img src={poolImage} alt="Emerald Bay swimming pool and sun terrace" loading="lazy" /><figcaption><strong>Resort-style swimming pool</strong><span>A landscaped terrace for relaxed afternoons.</span></figcaption></figure>
            <figure><img src={playAreaImage} alt="Emerald Bay shaded children’s play area" loading="lazy" /><figcaption><strong>Shaded children’s play zone</strong><span>A sheltered podium-level space for play.</span></figcaption></figure>
          </div>
          <div className="amenity-grid emerald-amenity-grid">
            {amenities.map(({ title, detail, icon: Icon }) => (
              <article className="amenity-card emerald-amenity-card" key={title}>
                <span className="amenity-icon"><Icon size={17} /></span>
                <h3>{title}</h3><p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DevelopmentEnquiry
        id="emerald-enquiry"
        description="Contact our sales team to receive the complete project brochure, specification documents, floor-plan material, pricing information and arrange a private consultation for Emerald Bay Nairobi."
        email="info@emeraldbay-nairobi.com"
        phone="+254 700 111 222"
        options={residences.map((residence) => residence.name)}
        selectedOption={selectedResidence}
        onOptionChange={setSelectedResidence}
        onSubmit={submitEnquiry}
        message={formMessage}
        onChange={() => setFormMessage('')}
      />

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
