import { useEffect, useState } from 'react';
import {
  ArrowRight, Building2, Compass, House, Instagram, Linkedin, Mail, MapPin, Menu, MessageCircle, Phone, ShieldCheck, X,
} from 'lucide-react';
import emeraldBayImage from './assets/emerald-bay-tower.jpg';
import emeraldBayCardImage from './assets/emerald-bay-aerial-view.webp';
import emeraldBayVideo from './assets/emerald-bay-video.mp4';
import lavingtonImage from './assets/property-lavington.jpg';
import kileleshwaImage from './assets/property-kileleshwa.jpg';
import kilimaniImage from './assets/property-kilimani.jpg';
import neighborhoodImage from './assets/nairobi-neighborhood.jpg';
import brandLogo from './assets/hgi-logo.jpeg';
import KileleshwaPage from './KileleshwaPage';
import EmeraldBayPage from './EmeraldBayPage';
import { HGI_INFO_EMAIL, HGI_OFFICE_ADDRESS, HGI_PHONE_NUMBERS } from './DevelopmentEnquiry';
import AdminDashboard from './AdminDashboard';
import ManagedPropertyPage from './ManagedPropertyPage';
import type { ManagedProperty } from './propertyTypes';

const navItems = [
  ['Home', '#home'], ['About', '#featured'], ['Developments', '#developments'],
  ['Locations', '#locations'], ['Contact', '#contact'],
];

const developments = [
  {
    title: 'Emerald Bay Residences', area: 'Nairobi, Kenya', image: emeraldBayCardImage,
    description: 'A high-rise residential community with curved green balconies and resort-style shared spaces.',
    features: ['320 Homes', '3B+G+20F', 'Nairobi'], href: '/developments/emerald-bay',
  },
  {
    title: 'Lavington Residences', area: 'Lavington, Nairobi', image: lavingtonImage,
    description: 'Contemporary residences designed for refined urban living.',
    features: ['Residential', 'Completed', 'Lavington'], href: '#contact',
  },
  {
    title: 'Kileleshwa Apartments', area: 'Kileleshwa, Nairobi', image: kileleshwaImage,
    description: 'A distinguished development in a prime location with exceptional connectivity.',
    features: ['Residential', 'Completed', 'Kileleshwa'], href: '/developments/kileleshwa-apartments',
  },
  {
    title: 'Kilimani Residences', area: 'Kilimani, Nairobi', image: kilimaniImage,
    description: 'A vibrant development offering residential and commercial spaces.',
    features: ['Residential', 'Completed', 'Kilimani'], href: '#contact',
  },
];

const locations = [
  { title: 'LAVINGTON', body: 'Established. Exclusive.', image: lavingtonImage },
  { title: 'KILELESHWA', body: 'Modern. Connected.', image: kileleshwaImage },
  { title: 'KILIMANI', body: 'Vibrant. Convenient.', image: kilimaniImage },
  { title: 'RIVERSIDE / WESTLANDS', body: 'Prestigious. Central.', image: neighborhoodImage },
];

function App() {
  if (window.location.pathname === '/admin') return <AdminDashboard />;
  if (window.location.pathname === '/developments/kileleshwa-apartments') return <KileleshwaPage />;
  if (window.location.pathname === '/developments/emerald-bay') return <EmeraldBayPage />;
  const managedPropertyPath = window.location.pathname.match(/^\/developments\/property\/(\d+)$/);
  if (managedPropertyPath) return <ManagedPropertyPage propertyId={Number(managedPropertyPath[1])} />;
  return <HomePage />;
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroVideoOpen, setHeroVideoOpen] = useState(true);
  const [managedProperties, setManagedProperties] = useState<ManagedProperty[]>([]);
  const [developmentError, setDevelopmentError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/properties')
      .then(async (response) => {
        if (!response.ok) {
          const result = await response.json() as { message?: string };
          throw new Error(result.message || 'Developments could not be loaded.');
        }
        return response.json() as Promise<ManagedProperty[]>;
      })
      .then((properties) => {
        if (active) setManagedProperties(properties);
      })
      .catch((loadError: unknown) => {
        if (active) setDevelopmentError(loadError instanceof Error ? loadError.message : 'Developments could not be loaded.');
      });
    return () => { active = false; };
  }, []);

  const managedDevelopmentCards = managedProperties.map((property) => ({
    title: property.title,
    area: property.location,
    image: property.imageUrl,
    href: `/developments/property/${property.id}`,
  }));
  const allDevelopmentCards = [
    ...developments.map(({ title, area, image, href }) => ({ title, area, image, href })),
    ...managedDevelopmentCards,
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main className="site-shell hgi-home-redesign">
      <header className="topbar">
        <div className="nav-inner">
          <a className="brand" href="#home" aria-label="HGI Properties home" onClick={closeMenu}>
            <img className="brand-logo" src={brandLogo} alt="HGI Properties Ltd" />
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)} data-testid="button-mobile-menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav id="main-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              label === 'Developments'
                ? <div className="nav-dropdown" key={href}>
                    <a href={href} onClick={closeMenu}>{label}</a>
                    <div className="nav-dropdown-menu">
                      <a href="/developments/emerald-bay" onClick={closeMenu}>Emerald Bay</a>
                      {managedProperties.map((property) => (
                        <a key={property.id} href={`/developments/property/${property.id}`} onClick={closeMenu}>{property.title}</a>
                      ))}
                    </div>
                  </div>
                : <a key={href} href={href} onClick={closeMenu} aria-current={href === '#home' ? 'page' : undefined}>{label}</a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Enquire now <ArrowRight size={12} /></a>
          </nav>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="container hero-content">
          <p className="hero-kicker">HGI Properties <span /> Nairobi, Kenya</p>
          <h1>Exceptional<br />Developments.<br /><span>Prime Nairobi<br />Locations.</span></h1>
          <p className="hero-copy">Thoughtfully designed spaces in Nairobi’s sought-after neighbourhoods.</p>
          <div className="hero-actions">
            <a className="button-gold" href="/developments/emerald-bay">Discover Emerald Bay <ArrowRight size={13} /></a>
            <a className="button-outline" href="#developments">All developments</a>
          </div>
        </div>
        {heroVideoOpen && (
          <div className="hero-video-popup" role="dialog" aria-label="Emerald Bay Residences video">
            <div className="hero-video-dialog">
              <button className="hero-video-close" type="button" aria-label="Close Emerald Bay video" onClick={() => setHeroVideoOpen(false)}>
                <X size={20} />
              </button>
              <video src={emeraldBayVideo} autoPlay muted controls playsInline aria-label="Emerald Bay property video" />
            </div>
          </div>
        )}
      </section>

      <section className="developments section" id="developments">
        <div className="container">
          <div className="section-head home-section-head">
            <div>
              <p className="section-label">Our Developments</p>
              <h2>Our Developments</h2>
            </div>
            <a className="text-link" href="#contact">View all developments <ArrowRight size={13} /></a>
          </div>
          {developmentError && <p className="development-load-error" role="alert">{developmentError}</p>}
          <div className="development-grid">
            {allDevelopmentCards.map((project) => (
              <article className="development-card" key={project.href}>
                <a className="development-photo" href={project.href} aria-label={'View ' + project.title}>
                  {project.image
                    ? <img src={project.image} alt={project.area + ' development'} loading="lazy" />
                    : <span className="development-image-placeholder" role="img" aria-label="Development image unavailable"><Building2 size={28} /></span>}
                </a>
                <div className="development-body">
                  <h3>{project.title}</h3>
                  <span className="location-line"><MapPin size={13} aria-hidden="true" /> {project.area}</span>
                  <a className="development-view" href={project.href}>View development <ArrowRight size={13} /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="impact" aria-label="HGI at a glance">
        <div className="container impact-grid">
          <div className="impact-item"><Building2 className="impact-icon" size={25} /><div><div className="impact-value">12+</div><div className="impact-label">Developments</div></div></div>
          <div className="impact-item"><House className="impact-icon" size={25} /><div><div className="impact-value">250+</div><div className="impact-label">Homes</div></div></div>
          <div className="impact-item"><Compass className="impact-icon" size={25} /><div><div className="impact-value">35,000+</div><div className="impact-label">m² Developed</div></div></div>
          <div className="impact-item"><MapPin className="impact-icon" size={25} /><div><div className="impact-value">6+</div><div className="impact-label">Locations</div></div></div>
        </div>
      </section>

      <section className="locations" id="locations">
        <div className="container">
          <div className="section-head home-section-head">
            <div>
              <p className="section-label">Our Locations</p>
              <h2>Prime Locations</h2>
            </div>
            <a className="text-link" href="#locations">Explore all locations <ArrowRight size={13} /></a>
          </div>
          <div className="location-grid">
            {locations.map((location) => (
              <a className="location-card" href={location.title === 'KILELESHWA' ? '/developments/kileleshwa-apartments' : '#developments'} key={location.title}>
                <img className="location-image" src={location.image} alt={location.title + ' neighbourhood in Nairobi'} loading="lazy" />
                <div className="location-content">
                  <h3>{location.title}</h3>
                  <p>{location.body}</p>
                  <span className="location-arrow" aria-hidden="true"><ArrowRight size={12} /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="feature" id="featured" aria-labelledby="featured-heading">
        <div className="feature-photo"><img src={emeraldBayImage} alt="Emerald Bay residential tower and landscaped grounds" loading="lazy" /></div>
        <div className="feature-copy">
          <p className="section-label">Featured Development · Nairobi</p>
          <h2 id="featured-heading">Emerald Bay Residences</h2>
          <div className="feature-points">
            <div className="feature-point"><MapPin size={20} /><span>Prime<br />Locations</span></div>
            <div className="feature-point"><ShieldCheck size={20} /><span>Quality<br />Finishes</span></div>
            <div className="feature-point"><Building2 size={20} /><span>Modern<br />Design</span></div>
          </div>
          <a className="button-gold" href="/developments/emerald-bay">Explore Emerald Bay <ArrowRight size={13} /></a>
        </div>
      </section>

      <section className="home-contact" id="contact">
        <img className="home-contact-image" src={emeraldBayImage} alt="Emerald Bay residential tower in its landscaped setting" loading="lazy" />
        <div className="home-contact-shade" aria-hidden="true" />
        <div className="container home-contact-inner">
          <div className="home-contact-copy">
            <p className="section-label">Get in touch</p>
            <h2>Find Your Next<br />Opportunity</h2>
            <p>Speak to our team about our developments.</p>
            <div className="home-contact-actions">
              <a className="button-gold" href={`mailto:${HGI_INFO_EMAIL}?subject=Property%20enquiry`}>Enquire now <ArrowRight size={13} /></a>
              <a className="whatsapp-link" href="https://wa.me/254140333666" target="_blank" rel="noopener noreferrer"><MessageCircle size={15} aria-hidden="true" /> Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div>
              <a className="brand" href="#home" aria-label="HGI Properties home">
                <img className="brand-logo" src={brandLogo} alt="HGI Properties Ltd" />
              </a>
              <p className="footer-blurb">Exceptional Developments.<br />Prime Nairobi Locations.</p>
            </div>
            <div><h3>Quick Links</h3><div className="footer-links">{navItems.slice(1).map(([label, href]) => <a href={href} key={href}>{label}</a>)}</div></div>
            <div className="footer-contact">
              <h3>Contact Us</h3>
              {HGI_PHONE_NUMBERS.map((phone) => <p key={phone}><Phone size={13} /><a href={'tel:' + phone.replace(/[^\d+]/g, '')}>{phone}</a></p>)}
              <p><Mail size={13} /><a href={'mailto:' + HGI_INFO_EMAIL}>{HGI_INFO_EMAIL}</a></p>
              <p><MapPin size={13} /> {HGI_OFFICE_ADDRESS}</p>
            </div>
            <div><h3>Follow Us</h3><div className="social-links"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={15} /></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={15} /></a><a href="https://www.facebook.com/" aria-label="Facebook"><span aria-hidden="true" style={{ fontWeight: 700, fontSize: 14 }}>f</span></a></div></div>
          </div>
          <div className="footer-bottom"><span>© 2026 HGI Properties. All Rights Reserved.</span><div className="footer-legal"><a href="#contact">Privacy Policy</a><a href="#contact">Terms &amp; Conditions</a></div></div>
        </div>
      </footer>
    </main>
  );
}
export default App;
