import { useState, type CSSProperties, type FormEvent } from 'react';
import {
  ArrowRight, ArrowUpRight, Building2, Check, ChevronRight, Clock3, Compass, House,
  Instagram, Linkedin, Mail, MapPin, Menu, MessageCircle, Phone, ShieldCheck, Trees, Users, X,
} from 'lucide-react';
import heroImage from './assets/hero-nairobi.jpg';
import lavingtonImage from './assets/property-lavington.jpg';
import kileleshwaImage from './assets/property-kileleshwa.jpg';
import kilimaniImage from './assets/property-kilimani.jpg';
import interiorImage from './assets/feature-interior.jpg';
import neighborhoodImage from './assets/nairobi-neighborhood.jpg';
import brandLogo from './assets/hgi-logo.svg';
import KileleshwaPage from './KileleshwaPage';
import EmeraldBayPage from './EmeraldBayPage';

const navItems = [
  ['Home', '#home'], ['About Us', '#about'], ['Our Developments', '#developments'],
  ['Locations', '#locations'], ['Why HGI', '#why-hgi'], ['Contact', '#contact'],
];

const developments = [
  {
    title: 'HGI LAVINGTON RESIDENCES', area: 'Lavington, Nairobi', image: lavingtonImage,
    description: 'Contemporary residences designed for refined urban living.',
    features: ['Residential', 'Completed', 'Lavington'], href: '#contact',
  },
  {
    title: 'HGI KILELESHWA APARTMENTS', area: 'Kileleshwa, Nairobi', image: kileleshwaImage,
    description: 'A distinguished development in a prime location with exceptional connectivity.',
    features: ['Residential', 'Completed', 'Kileleshwa'], href: '/developments/kileleshwa-apartments',
  },
  {
    title: 'HGI KILIMANI RESIDENCES', area: 'Kilimani, Nairobi', image: kilimaniImage,
    description: 'A vibrant development offering residential and commercial spaces.',
    features: ['Residential', 'Completed', 'Kilimani'], href: '#contact',
  },
  {
    title: 'EMERALD BAY RESIDENCES', area: 'Nairobi, Kenya', image: heroImage,
    description: 'A high-rise residential community with curved green balconies and resort-style shared spaces.',
    features: ['346 Homes', 'G+17 Floors', 'Nairobi'], href: '/developments/emerald-bay',
  },
];

const locations = [
  { title: 'LAVINGTON', body: 'Refined residential living in one of Nairobi’s most established and sought-after neighbourhoods.', image: lavingtonImage },
  { title: 'KILELESHWA', body: 'Contemporary urban living with exceptional connectivity to Nairobi’s key destinations.', image: kileleshwaImage },
  { title: 'KILIMANI', body: 'A vibrant neighbourhood offering an ideal balance of convenience and accessibility.', image: kilimaniImage },
  { title: 'RIVERSIDE / WESTLANDS', body: 'Strategic locations for premium residential and commercial development.', image: neighborhoodImage },
];

function App() {
  if (window.location.pathname === '/developments/kileleshwa-apartments') return <KileleshwaPage />;
  if (window.location.pathname === '/developments/emerald-bay') return <EmeraldBayPage />;
  return <HomePage />;
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSubmitError(false);
    setSubmitMessage('Thank you. Your enquiry is ready, but this website is not connected to a submission service, so it has not been sent.');
    form.reset();
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <div className="nav-inner">
          <a className="brand" href="#home" aria-label="HGI Properties home" onClick={closeMenu}>
            <img className="brand-logo" src={brandLogo} alt="HGI Properties Ltd" />
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)} data-testid="button-mobile-menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav id="main-navigation" className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Enquire now <ArrowRight size={12} /></a>
          </nav>
        </div>
      </header>

      <section className="hero" id="home" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="container hero-content reveal">
          <span className="eyebrow">Exceptional Developments</span>
          <h1>Exceptional Developments.<br />Prime Nairobi Locations.</h1>
          <p className="hero-copy">Discover thoughtfully designed residential and commercial spaces in some of Nairobi’s most sought-after neighbourhoods.</p>
          <div className="hero-actions">
            <a className="button-gold" href="#developments">Explore residences <ArrowRight size={13} /></a>
            <a className="button-outline" href="#contact">Book a viewing <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="container about-row">
          <div>
            <p className="section-label">About HGI</p>
            <h2>Building Spaces.<br />Creating Value.</h2>
          </div>
          <div>
            <p className="about-copy">At HGI Properties, we believe exceptional property begins with the right location, thoughtful design and uncompromising attention to quality. We develop distinctive residential and commercial spaces in carefully selected locations across Nairobi, creating environments designed for modern lifestyles and lasting value.</p>
            <a className="text-link" href="#why-hgi">Discover HGI <ArrowRight size={12} /></a>
          </div>
        </div>
      </section>

      <section className="developments section" id="developments">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-label">Our Developments</p>
              <h2>Discover Our Signature Developments</h2>
              <p>Explore our portfolio of thoughtfully designed developments in Nairobi’s most desirable locations.</p>
            </div>
            <a className="text-link" href="#contact">View all developments <ArrowRight size={12} /></a>
          </div>
          <div className="development-grid">
            {developments.map((project, index) => (
              <article className="development-card" key={project.title}>
                <div className="development-photo">
                  <img src={project.image} alt={`${project.area} residential development`} loading="lazy" />
                  <span className="badge">COMPLETED</span>
                </div>
                <div className="development-body">
                  <h3>{project.title}</h3>
                  <span className="location-line"><MapPin size={11} /> {project.area}</span>
                  <p>{project.description}</p>
                  <div className="meta-line">
                    {project.features.map((feature) => <span key={feature}><Check size={9} /> {feature}</span>)}
                  </div>
                  <a className="button-gold small-gold" href={project.href} aria-label={`View ${project.title}`}>View development <ArrowRight size={11} /></a>
                </div>
                <span className="sr-only">Development {index + 1}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="impact" aria-label="HGI at a glance">
        <div className="container impact-grid">
          <div className="impact-item"><Building2 className="impact-icon" size={22} /><div><div className="impact-value">12+</div><div className="impact-label">Completed<br />Developments</div></div></div>
          <div className="impact-item"><House className="impact-icon" size={22} /><div><div className="impact-value">250+</div><div className="impact-label">Homes Delivered</div></div></div>
          <div className="impact-item"><Compass className="impact-icon" size={22} /><div><div className="impact-value">35,000+</div><div className="impact-label">Sq. Metres Developed</div></div></div>
          <div className="impact-item"><MapPin className="impact-icon" size={22} /><div><div className="impact-value">6+</div><div className="impact-label">Prime Locations</div></div></div>
        </div>
      </section>

      <section className="locations" id="locations">
        <div className="container">
          <p className="section-label">Our Locations</p>
          <h2>Prime Locations. Exceptional Living.</h2>
          <p className="locations-intro">We develop in carefully selected neighbourhoods where location, lifestyle and long-term value come together.</p>
          <div className="location-grid">
            {locations.map((location) => (
              <a className="location-card" href={location.title === 'KILELESHWA' ? '/developments/kileleshwa-apartments' : '#contact'} key={location.title} style={{ '--location-image': `url(${location.image})` } as CSSProperties}>
                <div className="location-content">
                  <h3>{location.title}</h3>
                  <p>{location.body}</p>
                  <span>Explore location <ChevronRight size={11} /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="feature" aria-labelledby="featured-heading">
        <div className="feature-photo"><img src={interiorImage} alt="Calm, contemporary living room with Nairobi skyline views" loading="lazy" /></div>
        <div className="feature-copy">
          <p className="section-label">Featured Development</p>
          <h2 id="featured-heading">Designed for Exceptional Living</h2>
          <p>Discover a thoughtfully designed residential development combining craftsmanship and a prime Nairobi address to create an exceptional living experience.</p>
          <div className="feature-points">
            <div className="feature-point"><MapPin size={16} /><span>Prime<br />Location</span></div>
            <div className="feature-point"><Building2 size={16} /><span>Contemporary<br />Architecture</span></div>
            <div className="feature-point"><Trees size={16} /><span>Quality<br />Finishes</span></div>
            <div className="feature-point"><ShieldCheck size={16} /><span>Secure<br />Living</span></div>
          </div>
          <a className="button-gold" href="/developments/kileleshwa-apartments">Explore development <ArrowRight size={12} /></a>
        </div>
      </section>

      <section className="why" id="why-hgi">
        <div className="container">
          <p className="section-label">Why HGI</p>
          <h2>Why Choose HGI Properties?</h2>
          <p className="why-intro">Our approach is simple: identify exceptional locations, develop thoughtfully and deliver spaces that create lasting value.</p>
          <div className="why-grid">
            <article className="why-item"><span className="why-icon"><MapPin size={16} /></span><div><h3>Prime Locations</h3><p>Strategically positioned developments in desirable Nairobi neighbourhoods.</p></div></article>
            <article className="why-item"><span className="why-icon"><Building2 size={16} /></span><div><h3>Exceptional Quality</h3><p>Attention to materials, finishes and construction standards at every stage.</p></div></article>
            <article className="why-item"><span className="why-icon"><Users size={16} /></span><div><h3>Thoughtful Design</h3><p>Spaces created around the needs of modern families, professionals and businesses.</p></div></article>
            <article className="why-item"><span className="why-icon"><Clock3 size={16} /></span><div><h3>Lasting Value</h3><p>Developments positioned to provide both exceptional living and long-term investment potential.</p></div></article>
          </div>
        </div>
      </section>

      <section className="panorama" style={{ backgroundImage: `url(${neighborhoodImage})` }}>
        <div className="container panorama-inner">
          <div>
            <h2>More Than Property.<br />Spaces Designed for Life.</h2>
            <p>From location selection to architectural design and delivery, we focus on creating spaces that stand apart today and retain their value tomorrow.</p>
          </div>
          <a className="button-gold" href="#developments">Our developments <ArrowRight size={12} /></a>
        </div>
      </section>

      <section className="homepage-cta" aria-label="Book a viewing">
        <div className="container homepage-cta-panel">
          <div className="homepage-cta-copy">
            <p className="section-label">Private viewing</p>
            <h2>Schedule a private viewing.</h2>
            <p>Speak with our team to receive project details, floor plans and a tailored shortlist of the right residence for you.</p>
          </div>

          <div className="homepage-cta-actions">
            <a className="button-gold" href="#developments">Explore residences <ArrowRight size={13} /></a>
            <a className="button-metal" href="#contact">Book a viewing <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-photo"><img src={heroImage} alt="Warmly lit HGI residential entrance" loading="lazy" /></div>
        <div className="contact-form-wrap">
          <p className="section-label">Let’s Find the Right Opportunity for You</p>
          <h2>Interested in one of our developments?</h2>
          <p>We’d be happy to help. Get in touch with our team.</p>
          <form className="enquiry-form" onSubmit={handleSubmit} onChange={() => { if (submitMessage) setSubmitMessage(''); }} noValidate data-testid="form-enquiry">
            <label className="sr-only" htmlFor="enquiry-name">Full name</label>
            <input id="enquiry-name" name="name" autoComplete="name" placeholder="Full Name" required minLength={2} data-testid="input-name" />
            <label className="sr-only" htmlFor="enquiry-phone">Phone number</label>
            <input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone Number" required minLength={7} data-testid="input-phone" />
            <label className="sr-only" htmlFor="enquiry-email">Email address</label>
            <input id="enquiry-email" name="email" type="email" autoComplete="email" placeholder="Email Address" required data-testid="input-email" />
            <label className="sr-only" htmlFor="enquiry-interest">Development of interest</label>
            <select id="enquiry-interest" name="interest" defaultValue="" required data-testid="select-interest">
              <option value="" disabled>Development / Location of Interest</option>
              <option>HGI Lavington Residences</option>
              <option>HGI Kileleshwa Apartments</option>
              <option>HGI Kilimani Residences</option>
              <option>Other enquiry</option>
            </select>
            <label className="sr-only" htmlFor="enquiry-message">Your message</label>
            <textarea id="enquiry-message" name="message" placeholder="Message" required minLength={10} data-testid="input-message" />
            <button className="button-gold small-gold" type="submit" data-testid="button-submit-enquiry">Send enquiry <ArrowRight size={11} /></button>
            {submitMessage && <p className={`form-message${submitError ? ' error' : ''}`} role="status" aria-live="polite" data-testid="status-enquiry">{submitMessage}</p>}
          </form>
        </div>
        <aside className="contact-aside">
          <h3>Prefer WhatsApp?</h3>
          <p>Chat with our team directly on WhatsApp for a faster response.</p>
          <a className="whatsapp-link" href="https://wa.me/18009876543" target="_blank" rel="noreferrer"><MessageCircle size={14} aria-hidden="true" /> Chat with us on WhatsApp</a>
        </aside>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div>
              <a className="brand" href="#home">
                <img className="brand-logo" src={brandLogo} alt="HGI Properties Ltd" />
              </a>
              <p className="footer-blurb">Creating exceptional spaces and lasting value across Nairobi.</p>
            </div>
            <div><h3>Quick Links</h3><div className="footer-links">{navItems.slice(1).map(([label, href]) => <a href={href} key={href}>{label}</a>)}<a href="#developments">Our Developments</a></div></div>
            <div className="footer-contact"><h3>Contact Us</h3><p><Phone size={11} /> 1 800 987 6543</p><p><Mail size={11} /> info@hgiproperties.com</p><p><MapPin size={11} /> Nairobi, Kenya</p></div>
            <div><h3>Follow Us</h3><div className="social-links"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={13} /></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={13} /></a><a href="https://www.facebook.com/" aria-label="Facebook"><span aria-hidden="true" style={{ fontWeight: 700, fontSize: 12 }}>f</span></a></div></div>
          </div>
          <div className="footer-bottom"><span>© 2026 HGI Properties. All Rights Reserved.</span><div className="footer-legal"><a href="#contact">Privacy Policy</a><a href="#contact">Terms &amp; Conditions</a></div></div>
        </div>
      </footer>
    </main>
  );
}

export default App;
