import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, BedDouble, Building2, Check, MapPin, Trees, Users, Waves } from 'lucide-react';
import exteriorImage from './assets/emerald-bay-exterior.webp';
import entranceImage from './assets/emerald-bay-entrance.webp';
import lobbyImage from './assets/emerald-bay-lobby.webp';
import gardenImage from './assets/emerald-bay-garden.webp';
import poolImage from './assets/emerald-bay-pool.webp';
import playAreaImage from './assets/emerald-bay-play-area.webp';
import gymImage from './assets/emerald-bay-gym.webp';
import yogaImage from './assets/emerald-bay-yoga-studio.webp';
import './EmeraldBayPage.css';

const projectFacts = [
  { value: '346', label: 'planned residences' },
  { value: 'G+17', label: 'tower floors' },
  { value: '2,310.22 m²', label: 'planned site area' },
  { value: '192', label: 'underground parking bays' },
];

const apartmentTypes = [
  { name: 'Studio Residence', size: '33.20–41.45 m²', icon: Building2, description: 'Efficient layouts with a private curved balcony and room for everyday living.' },
  { name: 'One-Bedroom Suite', size: '57.32–63.76 m²', icon: BedDouble, description: 'Separate sleeping and living zones, with a generous balcony for natural light.' },
  { name: 'Two-Bedroom Family', size: '79.44–89.62 m²', icon: BedDouble, description: 'A family-focused layout with separate bedrooms and an expansive balcony.' },
];

const amenities = [
  { name: 'Swimming pool', description: 'A resort-style pool and sun terrace for time to unwind.', image: poolImage, alt: 'Emerald Bay swimming pool rendering', icon: Waves },
  { name: 'Children’s play zone', description: 'A shaded activity area planned beneath the building podium.', image: playAreaImage, alt: 'Shaded children’s play area rendering', icon: Users },
  { name: 'Fitness room', description: 'A bright gym with cardio equipment and strength-training space.', image: gymImage, alt: 'Emerald Bay fitness room rendering', icon: Check },
  { name: 'Yoga studio', description: 'A calm studio space for stretching and mindful movement.', image: yogaImage, alt: 'Emerald Bay yoga studio rendering', icon: Check },
  { name: 'Landscaped courtyard', description: 'Planting and shared outdoor spaces woven into the development.', image: gardenImage, alt: 'Landscaped Emerald Bay courtyard rendering', icon: Trees },
  { name: 'Arrival lobby', description: 'A light-filled lobby designed as a welcoming arrival space.', image: lobbyImage, alt: 'Emerald Bay lobby rendering', icon: Building2 },
];

const gallery = [
  { image: exteriorImage, alt: 'Full exterior view of the Emerald Bay residential tower' },
  { image: entranceImage, alt: 'Emerald Bay entrance and landscaped arrival court' },
  { image: poolImage, alt: 'Pool deck and landscaped swimming pool' },
  { image: lobbyImage, alt: 'Bright shared lobby interior' },
  { image: playAreaImage, alt: 'Children’s activity area beneath the podium' },
  { image: gymImage, alt: 'Fitness room with cardio and strength equipment' },
  { image: yogaImage, alt: 'Yoga studio with open floor space' },
  { image: gardenImage, alt: 'Courtyard garden beside the residential building' },
];

export default function EmeraldBayPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Emerald Bay Nairobi | HGI Properties';
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const createdDescription = !description;
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    const previousDescription = description.content;
    description.content = 'Explore Emerald Bay, a planned Nairobi residential project with planted balconies, apartment layouts and shared lifestyle amenities.';
    return () => {
      document.title = previousTitle;
      if (description) {
        if (createdDescription) description.remove();
        else description.content = previousDescription;
      }
    };
  }, []);

  return (
    <main className="site-shell emerald-bay-page">
      <header className="topbar emerald-topbar">
        <div className="nav-inner">
          <a className="brand" href="/" aria-label="HGI Properties home">
            <span className="brand-mark">HGI</span>
            <span className="brand-caption">Exceptional Developments.<br />Prime Nairobi Locations.</span>
          </a>
          <nav className="emerald-primary-nav" aria-label="Emerald Bay page navigation">
            <a href="#overview">Overview</a><a href="#residences">Residences</a><a href="#amenities">Amenities</a><a href="#gallery">Gallery</a>
          </nav>
          <a className="nav-cta emerald-header-cta" href="/#contact">Enquire <ArrowRight size={14} /></a>
        </div>
      </header>

      <section className="emerald-hero" aria-labelledby="emerald-title">
        <div className="emerald-hero-shade" />
        <div className="container emerald-hero-content">
          <a className="emerald-back-link" href="/#developments"><ArrowLeft size={14} /> All HGI developments</a>
          <p className="emerald-eyebrow">Residential project · Nairobi, Kenya</p>
          <h1 id="emerald-title">Emerald <span>Bay</span></h1>
          <p className="emerald-hero-copy">Curved balconies, planted terraces and shared spaces shape a contemporary high-rise residential community.</p>
          <div className="emerald-hero-actions">
            <a className="emerald-button emerald-button-gold" href="#residences">Explore residences <ArrowRight size={15} /></a>
            <a className="emerald-button emerald-button-outline" href="/#contact">Enquire through HGI</a>
          </div>
          <div className="emerald-hero-location"><MapPin size={15} /> Nairobi, Kenya</div>
        </div>
        <span className="emerald-hero-caption">Project visualisation</span>
      </section>

      <nav className="emerald-section-nav" aria-label="On this page">
        <div className="container emerald-section-nav-inner">
          <span className="emerald-nav-title">Emerald Bay</span>
          <div className="emerald-section-links"><a href="#overview">Overview</a><a href="#masterplan">Masterplan</a><a href="#residences">Residences</a><a href="#amenities">Amenities</a><a href="#gallery">Gallery</a></div>
        </div>
      </nav>

      <section className="emerald-overview" id="overview">
        <div className="container">
          <div className="emerald-overview-heading">
            <div><p className="emerald-section-label">01 / Project overview</p><h2>Vertical living, softened by greenery.</h2></div>
            <p>Emerald Bay is presented as a high-rise residential project with flowing balconies, planted terraces and shared spaces for everyday life in Nairobi.</p>
          </div>
          <div className="emerald-stat-grid">
            {projectFacts.map((fact) => <article className="emerald-stat" key={fact.label}><span className="emerald-stat-value">{fact.value}</span><span className="emerald-stat-label">{fact.label}</span></article>)}
          </div>
          <p className="emerald-source-note">Project figures and unit sizes are shown as provided in the supplied materials.</p>
        </div>
      </section>

      <section className="emerald-masterplan" id="masterplan">
        <div className="container emerald-masterplan-grid">
          <div className="emerald-masterplan-copy">
            <p className="emerald-section-label">02 / Site &amp; planning</p><h2>A compact site with room for shared spaces.</h2>
            <p>The project brief describes underground vehicle parking, a shaded play area and planted courtyard spaces alongside the residential tower.</p>
            <dl className="emerald-planning-facts">
              <div><dt>Planned site area</dt><dd>2,310.22 m²</dd></div><div><dt>Total gross floor area</dt><dd>30,762.40 m²</dd></div>
              <div><dt>Saleable residential area</dt><dd>23,896.72 m²</dd></div><div><dt>Floor area ratio</dt><dd>10.42</dd></div>
              <div><dt>Building density</dt><dd>53.26%</dd></div><div><dt>Underground parking</dt><dd>192 bays</dd></div>
            </dl>
          </div>
          <figure className="emerald-masterplan-image"><img src={entranceImage} alt="Emerald Bay entrance rendering with landscaped grounds" loading="lazy" /><figcaption>Entrance visualisation</figcaption></figure>
        </div>
      </section>

      <section className="emerald-residences" id="residences">
        <div className="container">
          <div className="emerald-section-heading"><p className="emerald-section-label">03 / Apartment options</p><h2>Layouts for different ways of living.</h2><p>Three apartment types are outlined in the supplied project page.</p></div>
          <div className="emerald-unit-grid">
            {apartmentTypes.map(({ name, size, description, icon: Icon }, index) => (
              <article className="emerald-unit-card" key={name}>
                <span className="emerald-unit-number">0{index + 1}</span><span className="emerald-unit-icon"><Icon size={21} strokeWidth={1.6} /></span>
                <h3>{name}</h3><p className="emerald-unit-size">{size}</p><p className="emerald-unit-description">{description}</p>
                <a href="/#contact" className="emerald-text-link">Ask HGI about this layout <ArrowRight size={14} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="emerald-amenities" id="amenities">
        <div className="container">
          <div className="emerald-section-heading emerald-section-heading-row">
            <div><p className="emerald-section-label">04 / Shared amenities</p><h2>Spaces to move, gather and unwind.</h2></div>
            <p>The supplied materials highlight a mix of indoor facilities, outdoor greenery and family spaces.</p>
          </div>
          <div className="emerald-amenity-grid">
            {amenities.map(({ name, description, image, alt, icon: Icon }) => (
              <article className="emerald-amenity-card" key={name}>
                <div className="emerald-amenity-image"><img src={image} alt={alt} loading="lazy" /></div>
                <div className="emerald-amenity-copy"><span className="emerald-amenity-icon"><Icon size={17} strokeWidth={1.7} /></span><h3>{name}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
          <div className="emerald-design-note"><Check size={16} /><span>Curved balconies and vertical planting are central to the project’s architectural concept.</span></div>
        </div>
      </section>

      <section className="emerald-gallery" id="gallery">
        <div className="container">
          <div className="emerald-section-heading"><p className="emerald-section-label">05 / Visual gallery</p><h2>A closer look at Emerald Bay.</h2><p>Illustrative project imagery supplied for this property profile.</p></div>
          <div className="emerald-gallery-grid">
            {gallery.map((item) => <figure className="emerald-gallery-item" key={item.alt}><img src={item.image} alt={item.alt} loading="lazy" /></figure>)}
          </div>
        </div>
      </section>

      <section className="emerald-enquiry">
        <div className="container emerald-enquiry-inner">
          <div><p className="emerald-section-label">Interested in Emerald Bay?</p><h2>Talk to HGI about the project.</h2><p>Use the HGI enquiry page to request more information about Emerald Bay and its apartment layouts.</p></div>
          <a className="emerald-button emerald-button-gold" href="/#contact">Make an enquiry <ArrowRight size={15} /></a>
        </div>
      </section>

      <footer className="emerald-footer">
        <div className="container emerald-footer-inner">
          <a className="brand" href="/" aria-label="HGI Properties home"><span className="brand-mark">HGI</span><span className="brand-caption">Exceptional Developments.<br />Prime Nairobi Locations.</span></a>
          <p>Emerald Bay · Nairobi, Kenya</p><a href="/#developments">Back to HGI developments <ArrowRight size={13} /></a>
        </div>
      </footer>
    </main>
  );
}
