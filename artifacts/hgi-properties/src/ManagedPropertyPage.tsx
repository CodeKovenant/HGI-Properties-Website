import { useEffect, useState } from 'react';
import {
  ArrowRight, ArrowUp, ArrowUpRight, Building2, Check, ChevronRight, MapPin, Menu, X,
} from 'lucide-react';
import brandLogo from './assets/hgi-logo.jpeg';
import type { ManagedProperty } from './propertyTypes';

type ManagedPropertyPageProps = {
  propertyId: number;
  staticProperty?: ManagedProperty;
};

export default function ManagedPropertyPage({ propertyId, staticProperty }: ManagedPropertyPageProps) {
  const [property, setProperty] = useState<ManagedProperty | null>(staticProperty ?? null);
  const [error, setError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (staticProperty) {
      setProperty(staticProperty);
      setError('');
      return;
    }

    let active = true;
    fetch(`/api/properties/${propertyId}`)
      .then(async (response) => {
        if (!response.ok) {
          const result = await response.json() as { message?: string };
          throw new Error(result.message || 'This development could not be loaded.');
        }
        return response.json() as Promise<ManagedProperty>;
      })
      .then((result) => {
        if (active) setProperty(result);
      })
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'This development could not be loaded.');
      });
    return () => { active = false; };
  }, [propertyId, staticProperty]);

  useEffect(() => {
    if (property) document.title = `${property.title} | HGI Properties`;
  }, [property]);

  if (error || !property) {
    return (
      <main className="site-shell emerald-page managed-property-state">
        <p role={error ? 'alert' : 'status'}>{error || 'Loading development…'}</p>
        <a className="button-gold" href="/#developments">Back to developments <ArrowRight size={13} /></a>
      </main>
    );
  }

  const heroImage = property.imageUrl;
  const enquiryHref = `mailto:info@hgiproperties.co.ke?subject=${encodeURIComponent(`Enquiry about ${property.title}`)}`;

  return (
    <main className="site-shell detail-page emerald-page managed-property-page" id="top">
      <header className="topbar">
        <div className="nav-inner">
          <a className="brand" href="/" aria-label="HGI Properties home" onClick={() => setMenuOpen(false)}>
            <img className="brand-logo" src={brandLogo} alt="HGI Properties Ltd" />
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="managed-property-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav id="managed-property-navigation" className={'nav-links' + (menuOpen ? ' open' : '')} aria-label="Main navigation">
            <a href="/">Home</a>
            <a href="/#featured">About</a>
            <a className="active" href="/#developments" aria-current="page">Our Developments</a>
            <a href="/#contact">Contact</a>
            <a className="nav-cta" href={enquiryHref} onClick={() => setMenuOpen(false)}>Enquire now <ArrowRight size={12} /></a>
          </nav>
        </div>
      </header>

      <nav className="detail-breadcrumb container" aria-label="Breadcrumb">
        <a href="/">Home</a><ChevronRight size={11} /><a href="/#developments">Our Developments</a><ChevronRight size={11} /><span aria-current="page">{property.title}</span>
      </nav>

      <section className="detail-hero emerald-detail-hero" style={{ backgroundImage: heroImage ? `url("${heroImage}")` : 'linear-gradient(90deg, #07090d, #172126)' }}>
        <div className="detail-hero-shade" />
        <div className="container detail-hero-content">
          <a className="back-link" href="/#developments"><ArrowUpRight size={13} /> All developments</a>
          <p className="detail-eyebrow">{property.category} · {property.status}</p>
          <h1>{property.title}</h1>
          <p className="detail-location"><MapPin size={14} /> {property.location}</p>
          <p className="detail-lede">{property.description}</p>
          <div className="detail-hero-actions">
            <a className="button-gold" href="#property-overview">Discover this development <ArrowRight size={13} /></a>
            <a className="button-outline" href={enquiryHref}>Enquire now <ArrowRight size={13} /></a>
          </div>
        </div>
      </section>

      <nav className="property-section-nav" aria-label="On this page">
        <div className="container property-section-nav-inner">
          <span className="property-nav-title">{property.title}</span>
          <div className="property-nav-links">
            <a href="#property-overview">Overview</a>
            <a href="#property-details">Development details</a>
            <a href="#property-enquiry">Enquiries</a>
          </div>
        </div>
      </nav>

      <section className="detail-overview emerald-overview" id="property-overview">
        <div className="container">
          <div className="overview-grid emerald-overview-grid">
            <div className="overview-copy">
              <p className="section-label">Project overview</p>
              <h2>{property.title}</h2>
              <p>{property.description}</p>
            </div>
            <div className="fact-strip emerald-stat-grid" aria-label={`${property.title} project facts`}>
              <div><Building2 size={20} /><strong>{property.units.toLocaleString()}</strong><span>Total units</span></div>
              <div><ArrowUpRight size={20} /><strong>{property.floors.toLocaleString()}</strong><span>Floors</span></div>
              <div><MapPin size={20} /><strong>{property.location}</strong><span>Location</span></div>
              <div><Check size={20} /><strong>{property.status}</strong><span>Availability</span></div>
            </div>
          </div>

          <div className="design-section emerald-detail-grid" id="property-details">
            <div className="emerald-features">
              <p className="section-label">Development details</p>
              <h2>Considered spaces, made for living.</h2>
              <div className="emerald-plan-table managed-property-facts">
                <div><span>Property type</span><strong>{property.category}</strong></div>
                <div><span>Development status</span><strong>{property.status}</strong></div>
                <div><span>Homes</span><strong>{property.units.toLocaleString()} units</strong></div>
                <div><span>Building height</span><strong>{property.floors.toLocaleString()} floors</strong></div>
                {property.price && <div><span>Starting price</span><strong>{property.price}</strong></div>}
              </div>
            </div>
            <figure className="emerald-feature-photo">
              {heroImage
                ? <img src={heroImage} alt={`${property.title} development`} />
                : <span className="managed-property-image-placeholder"><Building2 size={52} aria-hidden="true" /><span>Development image not available</span></span>}
              <figcaption>{property.title} · {property.location}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="connectivity-section emerald-masterplan managed-property-enquiry" id="property-enquiry">
        <div className="container">
          <p className="section-label">Your next move</p>
          <h2>Discover {property.title}.</h2>
          <p className="emerald-section-copy">Speak with the HGI Properties team for more information about this development.</p>
          <a className="button-gold" href={enquiryHref}>Enquire about this property <ArrowRight size={13} /></a>
        </div>
      </section>

      <footer className="emerald-footer">
        <div className="container emerald-footer-inner">
          <a className="brand" href="/" aria-label="HGI Properties home">
            <img className="brand-logo" src={brandLogo} alt="HGI Properties Ltd" />
          </a>
          <div className="emerald-footer-links"><a href="/#developments">Developments</a><a href="/#locations">Locations</a><a href="/#contact">Contact</a></div>
          <span>© 2026 HGI Properties. All rights reserved.</span>
        </div>
      </footer>
      <a className="emerald-scroll-top" href="#top" aria-label="Scroll to page top"><ArrowUp size={16} /></a>
    </main>
  );
}
