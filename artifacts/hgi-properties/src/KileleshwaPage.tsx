import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowDownToLine, ArrowLeft, ArrowRight, BedDouble, Building2, Check,
  ChevronLeft, ChevronRight, Clock3, CookingPot, Droplets, MapPin,
  Menu, PanelsTopLeft, ShieldCheck, Trees, Truck, Waves, Zap, X,
} from 'lucide-react';
import kileleshwaImage from './assets/property-kileleshwa.jpg';
import interiorImage from './assets/feature-interior.jpg';
import lavingtonImage from './assets/property-lavington.jpg';
import kilimaniImage from './assets/property-kilimani.jpg';
import heroImage from './assets/hero-nairobi.jpg';
import neighborhoodImage from './assets/nairobi-neighborhood.jpg';

const gallery = [
  { image: kileleshwaImage, alt: 'Contemporary exterior of HGI Kileleshwa Apartments' },
  { image: interiorImage, alt: 'Bright contemporary apartment living room' },
  { image: lavingtonImage, alt: 'Landscaped residential grounds and balconies' },
  { image: interiorImage, alt: 'Open-plan lounge with city views' },
  { image: kilimaniImage, alt: 'Residential towers at dusk' },
  { image: heroImage, alt: 'Warmly lit Nairobi apartment building at twilight' },
];

const amenityDetails = [
  { title: 'Contemporary architecture', description: 'A considered architectural character, designed for modern living.', icon: PanelsTopLeft },
  { title: 'Premium finishes', description: 'Premium finishes and fittings throughout the apartments.', icon: Check },
  { title: 'Fitted kitchens', description: 'Modern kitchens, fully fitted for everyday use.', icon: CookingPot },
  { title: 'Room to step outside', description: 'Large balconies with scenic views.', icon: Waves },
  { title: 'High-speed lifts', description: 'Convenient vertical access throughout the development.', icon: Zap },
  { title: 'Secure parking', description: 'Ample secure parking for residents.', icon: Truck },
  { title: 'Security', description: '24/7 security supported by CCTV.', icon: ShieldCheck },
  { title: 'Backup supply', description: 'Backup power and water supply.', icon: Droplets },
  { title: 'Shared spaces', description: 'Well-designed common areas and landscaped gardens.', icon: Trees },
];

const apartmentOptions = [
  { title: '2 Bedroom Apartments', description: 'Well-designed layouts with spacious living areas and modern finishes.', image: interiorImage, beds: '2 bedrooms' },
  { title: '3 Bedroom Apartments', description: 'Ideal for families, offering generous space and contemporary design.', image: lavingtonImage, beds: '3 bedrooms' },
  { title: '4 Bedroom Penthouses', description: 'Expansive living spaces with premium finishes and panoramic views.', image: interiorImage, beds: '4 bedrooms' },
];

async function imageAsDataUrl(source: string): Promise<string> {
  const response = await fetch(source);
  if (!response.ok) throw new Error('Could not load the brochure image.');
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export default function KileleshwaPage() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [activeSection, setActiveSection] = useState('project');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'HGI Kileleshwa Apartments | HGI Properties';

    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const createdDescription = !description;
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    const previousDescription = description.content;
    description.content = 'Explore HGI Kileleshwa Apartments: a completed residential development with contemporary design, spacious interiors, and a prime Nairobi location.';

    return () => {
      document.title = previousTitle;
      if (description) {
        if (createdDescription) description.remove();
        else description.content = previousDescription;
      }
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['project', 'design', 'layouts', 'gallery', 'location', 'property-enquiry'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter((section): section is HTMLElement => !!section);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.15, 0.35] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function scrollGallery(direction: number) {
    galleryRef.current?.scrollBy({ left: direction * 250, behavior: 'smooth' });
  }

  async function downloadBrochure() {
    setMessage('');
    try {
      const { jsPDF } = await import('jspdf');
      const [coverImage, interiorPhoto] = await Promise.all([
        imageAsDataUrl(kileleshwaImage),
        imageAsDataUrl(interiorImage),
      ]);
      const brochure = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageWidth = brochure.internal.pageSize.getWidth();
      const margin = 18;

      brochure.setFillColor(16, 40, 50);
      brochure.rect(0, 0, pageWidth, 28, 'F');
      brochure.setTextColor(194, 162, 91);
      brochure.setFont('times', 'normal');
      brochure.setFontSize(24);
      brochure.text('HGI', margin, 18);
      brochure.setTextColor(255, 255, 255);
      brochure.setFont('helvetica', 'normal');
      brochure.setFontSize(8);
      brochure.text(['Exceptional Developments.', 'Prime Nairobi Locations.'], 51, 12);
      brochure.addImage(coverImage, 'JPEG', 0, 28, pageWidth, 79);

      brochure.setTextColor(154, 126, 56);
      brochure.setFont('helvetica', 'bold');
      brochure.setFontSize(8);
      brochure.text('COMPLETED DEVELOPMENT  |  KILELESHWA, NAIROBI', margin, 118);
      brochure.setTextColor(16, 40, 50);
      brochure.setFont('times', 'normal');
      brochure.setFontSize(27);
      brochure.text('HGI Kileleshwa Apartments', margin, 132);
      brochure.setTextColor(84, 101, 104);
      brochure.setFont('helvetica', 'normal');
      brochure.setFontSize(9);
      brochure.text(
        brochure.splitTextToSize(
          "Contemporary apartments in one of Nairobi's most sought-after neighbourhoods, designed for modern living with exceptional attention to detail.",
          pageWidth - margin * 2,
        ),
        margin,
        141,
      );

      brochure.setFillColor(244, 240, 230);
      brochure.rect(margin, 155, pageWidth - margin * 2, 24, 'F');
      brochure.setFontSize(8);
      const facts = [
        ['RESIDENCE', 'Apartments'],
        ['STATUS', 'Completed'],
        ['LOCATION', 'Kileleshwa'],
        ['LAYOUTS', '2, 3 & 4 bedrooms'],
      ];
      const factWidth = (pageWidth - margin * 2) / facts.length;
      facts.forEach(([label, value], index) => {
        const x = margin + factWidth * index + 5;
        brochure.setTextColor(154, 126, 56);
        brochure.setFont('helvetica', 'bold');
        brochure.setFontSize(7);
        brochure.text(label, x, 164);
        brochure.setTextColor(16, 40, 50);
        brochure.setFont('times', 'normal');
        brochure.setFontSize(10);
        brochure.text(value, x, 173);
      });

      brochure.setTextColor(16, 40, 50);
      brochure.setFont('times', 'normal');
      brochure.setFontSize(17);
      brochure.text('Designed for exceptional living', margin, 194);
      brochure.setTextColor(84, 101, 104);
      brochure.setFont('helvetica', 'normal');
      brochure.setFontSize(8);
      const featureLines = [
        'Contemporary architectural design',
        'Premium finishes and fittings',
        'Modern, fully fitted kitchens',
        'Spacious balconies and scenic views',
        'High-speed lifts and secure parking',
        '24/7 security, backup power and water',
      ];
      featureLines.forEach((feature, index) => {
        const column = index < 3 ? 0 : 1;
        const row = index % 3;
        const x = margin + column * 88;
        const y = 205 + row * 10;
        brochure.setFillColor(194, 162, 91);
        brochure.circle(x + 1.5, y - 1, 1.1, 'F');
        brochure.text(feature, x + 6, y);
      });

      brochure.addImage(interiorPhoto, 'JPEG', margin, 238, pageWidth - margin * 2, 39);
      brochure.setFillColor(16, 40, 50);
      brochure.rect(0, 284, pageWidth, 13, 'F');
      brochure.setTextColor(255, 255, 255);
      brochure.setFont('helvetica', 'normal');
      brochure.setFontSize(8);
      brochure.text('Contact HGI Properties for apartment layouts and viewing enquiries.', margin, 292);
      brochure.save('HGI-Kileleshwa-Apartments-Brochure.pdf');
    } catch {
      setMessage('The brochure could not be downloaded. Please try again.');
    }
  }

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setMessage('Your enquiry has not been sent because no submission service is connected. Please contact HGI directly by phone or email.');
    form.reset();
    setSelectedType('');
  }

  return (
    <main className="site-shell detail-page">
      <header className="topbar">
        <div className="nav-inner">
          <a className="brand" href="/" aria-label="HGI Properties home">
            <span className="brand-mark">HGI</span>
            <span className="brand-caption">Exceptional Developments.<br />Prime Nairobi Locations.</span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="detail-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav id="detail-navigation" className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            <a href="/">Home</a><a href="/#about">About Us</a><a className="active" href="/#developments" aria-current="page">Our Developments</a><a href="/#locations">Locations</a><a href="/#why-hgi">Why HGI</a><a href="/#contact">Contact</a>
            <a className="nav-cta" href="#property-enquiry">Book a viewing <ArrowRight size={12} /></a>
          </nav>
        </div>
      </header>

      <nav className="detail-breadcrumb container" aria-label="Breadcrumb">
        <a href="/">Home</a><ChevronRight size={11} /><a href="/#developments">Our Developments</a><ChevronRight size={11} /><span aria-current="page">HGI Kileleshwa Apartments</span>
      </nav>

      <section className="detail-hero" style={{ backgroundImage: `url(${kileleshwaImage})` }}>
        <div className="detail-hero-shade" />
        <div className="container detail-hero-content">
          <a className="back-link" href="/#developments"><ArrowLeft size={13} /> All developments</a>
          <p className="detail-eyebrow">Completed Development</p>
          <h1>HGI Kileleshwa<br />Apartments</h1>
          <p className="detail-location"><MapPin size={14} /> Kileleshwa, Nairobi</p>
          <p className="detail-lede">A premium residential development offering contemporary apartments in one of Nairobi’s most sought-after neighbourhoods. Designed for modern living with exceptional attention to detail.</p>
          <div className="detail-hero-actions">
            <a className="button-gold" href="#property-enquiry">Book a viewing <ArrowRight size={13} /></a>
            <button className="button-outline" type="button" onClick={downloadBrochure}><ArrowDownToLine size={13} /> Download brochure</button>
          </div>
        </div>
        <span className="detail-status">Completed</span>
      </section>

      <section className="gallery-section" id="gallery" aria-label="Property photo gallery">
        <div className="container gallery-row">
          <button className="gallery-arrow" type="button" onClick={() => scrollGallery(-1)} aria-label="Show previous photos"><ChevronLeft size={18} /></button>
          <div className="gallery-track" ref={galleryRef} tabIndex={0} aria-label="Gallery photos; scroll horizontally">
            {gallery.map((photo, index) => <button className="gallery-image" key={photo.alt} type="button" aria-label={`Photo ${index + 1}: ${photo.alt}`} onClick={() => {
              const node = galleryRef.current?.children[index] as HTMLElement | undefined;
              node?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }}><img src={photo.image} alt={photo.alt} loading={index ? 'lazy' : 'eager'} /></button>)}
          </div>
          <button className="gallery-arrow" type="button" onClick={() => scrollGallery(1)} aria-label="Show next photos"><ChevronRight size={18} /></button>
        </div>
      </section>

      <nav className="property-section-nav" aria-label="On this page">
        <div className="container property-section-nav-inner">
          <span className="property-nav-title">HGI Kileleshwa</span>
          <div className="property-nav-links">
            {[
              ['project', 'Overview'],
              ['design', 'Design & amenities'],
              ['layouts', 'Apartment layouts'],
              ['gallery', 'Gallery'],
              ['location', 'Location'],
              ['property-enquiry', 'Viewing'],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section className="detail-overview" id="project">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-copy">
              <p className="section-label">At a glance</p>
              <h2>Modern Living in the Heart of Kileleshwa</h2>
              <p>HGI Kileleshwa Apartments offer a refined blend of modern architecture, spacious interiors and premium finishes. Located in a serene and secure environment, this development is designed for families and professionals seeking a prestigious address with convenient access to key destinations across Nairobi.</p>
            </div>
            <div className="fact-strip" aria-label="HGI Kileleshwa at a glance">
              <div><Check size={21} /><strong>Completed</strong><span>Development status</span></div>
              <div><MapPin size={21} /><strong>Kileleshwa</strong><span>Location</span></div>
              <div><Building2 size={21} /><strong>Residential</strong><span>Apartments</span></div>
              <div><BedDouble size={21} /><strong>2 / 3 / 4</strong><span>Bedroom layouts</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="design-section" id="design">
        <div className="container">
          <div className="design-story">
            <div className="design-story-photo">
              <img src={interiorImage} alt="Spacious apartment living area with contemporary finishes" loading="lazy" />
              <span className="photo-caption">Architecture · Interiors · Detail</span>
            </div>
            <div className="design-story-copy">
              <p className="section-label">The design story</p>
              <h2>Considered in every detail.</h2>
              <p>Contemporary architecture sets the tone. Inside, spacious living areas, premium finishes and fittings, and modern fully fitted kitchens bring a refined ease to everyday life.</p>
              <p>Large balconies extend the living space outward, with scenic views completing the picture. Every element is drawn from the character of HGI Kileleshwa itself.</p>
              <a className="design-story-link" href="#layouts">Explore the apartment layouts <ArrowRight size={13} /></a>
            </div>
          </div>
          <div className="amenities-heading">
            <div>
              <p className="section-label">The details that matter</p>
              <h2>Made for everyday living</h2>
            </div>
            <p>A closer look at the features and shared spaces at HGI Kileleshwa.</p>
          </div>
          <div className="amenity-grid">
            {amenityDetails.map(({ title, description, icon: Icon }, index) => (
              <article className="amenity-card" key={title}>
                <span className="amenity-index">0{index + 1}</span>
                <span className="amenity-icon"><Icon size={19} strokeWidth={1.55} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="apartment-section" id="layouts">
        <div className="container">
          <div className="apartment-heading">
            <div><p className="section-label">Apartment Options</p><h2>Find a layout that fits your life</h2></div>
            <p>Explore the apartment configurations available within the development. Contact our team for further information.</p>
          </div>
          <div className="apartment-grid">
            {apartmentOptions.map((option) => <article className="apartment-card" key={option.title}>
              <img src={option.image} alt={`${option.title} interior`} loading="lazy" />
              <div className="apartment-card-copy">
                <p className="apartment-meta"><BedDouble size={13} /> {option.beds}</p>
                <h3>{option.title}</h3><p>{option.description}</p>
                <button type="button" className="apartment-link" onClick={() => { setSelectedType(option.title); document.getElementById('property-enquiry')?.scrollIntoView({ behavior: 'smooth' }); }}>View details <ArrowRight size={12} /></button>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="connectivity-section" id="location">
        <div className="container connectivity-grid">
          <div className="connectivity-copy">
            <p className="section-label">Location &amp; Connectivity</p>
            <h2>Well connected to the places that matter</h2>
            <p>Strategically located in Kileleshwa, the development offers easy access to key amenities, schools, shopping centres and business hubs, making it an ideal choice for both homeowners and investors.</p>
            <div className="travel-facts">
              <div><Clock3 size={18} /><strong>5 mins</strong><span>To Yaya Centre</span></div>
              <div><Clock3 size={18} /><strong>7 mins</strong><span>To International Schools</span></div>
              <div><Clock3 size={18} /><strong>10 mins</strong><span>To Westlands</span></div>
              <div><Clock3 size={18} /><strong>15 mins</strong><span>To CBD</span></div>
            </div>
            <a className="map-link" href="https://maps.google.com/?q=Kileleshwa%2C+Nairobi" target="_blank" rel="noreferrer">View location on map <ArrowRight size={13} /></a>
          </div>
          <div className="connectivity-photo"><img src={neighborhoodImage} alt="Tree-lined Nairobi neighborhood near Kileleshwa" loading="lazy" /></div>
        </div>
      </section>

      <section className="property-enquiry" id="property-enquiry">
        <div className="enquiry-image"><img src={heroImage} alt="HGI residential development at dusk" loading="lazy" /><div className="enquiry-image-caption"><span>HGI</span><small>Properties</small></div></div>
        <div className="property-form-panel">
          <p className="section-label">Arrange a viewing</p>
          <h2>See HGI Kileleshwa for yourself.</h2>
          <p>Share your details and our team can help with your viewing enquiry.</p>
          <form className="property-form" onSubmit={submitEnquiry} onChange={() => setMessage('')}>
            <label className="sr-only" htmlFor="property-name">Full name</label><input id="property-name" name="name" placeholder="Full Name" autoComplete="name" required minLength={2} />
            <label className="sr-only" htmlFor="property-phone">Phone number</label><input id="property-phone" name="phone" type="tel" placeholder="Phone Number" autoComplete="tel" required minLength={7} />
            <label className="sr-only" htmlFor="property-email">Email address</label><input id="property-email" name="email" type="email" placeholder="Email Address" autoComplete="email" required />
            <label className="sr-only" htmlFor="property-type">Apartment type of interest</label><select id="property-type" name="type" value={selectedType} onChange={(event) => setSelectedType(event.target.value)} required><option value="" disabled>Apartment Type of Interest</option>{apartmentOptions.map((option) => <option key={option.title} value={option.title}>{option.title}</option>)}</select>
            <label className="sr-only" htmlFor="property-message">Message, optional</label><textarea id="property-message" name="message" placeholder="Message (Optional)" />
            <button className="button-gold" type="submit">Send enquiry <ArrowRight size={12} /></button>
            {message && <p className="form-message" role="status" aria-live="polite">{message}</p>}
          </form>
          <div className="enquiry-or"><span /> Or <span /></div>
          <a className="property-whatsapp" href="https://wa.me/254700000000" target="_blank" rel="noreferrer"><span aria-hidden="true">W</span> Chat with us on WhatsApp</a>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div><a className="brand" href="/"><span className="brand-mark">HGI</span><span className="brand-caption">Exceptional Developments.<br />Prime Nairobi Locations.</span></a><p className="footer-blurb">Creating exceptional spaces and lasting value across Nairobi.</p></div>
            <div><h3>Quick Links</h3><div className="footer-links"><a href="/">Home</a><a href="/#about">About Us</a><a href="/#developments">Our Developments</a><a href="/#locations">Locations</a><a href="/#why-hgi">Why HGI</a><a href="/#contact">Contact</a></div></div>
            <div className="footer-contact"><h3>Contact Us</h3><p>+254 700 000 000</p><p>info@hgiproperties.co.ke</p><p><MapPin size={11} /> Nairobi, Kenya</p></div>
            <div><h3>Follow Us</h3><div className="social-links"><a href="https://www.instagram.com/" aria-label="Instagram">in</a><a href="https://www.linkedin.com/" aria-label="LinkedIn">in</a><a href="https://www.facebook.com/" aria-label="Facebook">f</a></div></div>
          </div>
          <div className="footer-bottom"><span>© 2026 HGI Properties. All Rights Reserved.</span><div className="footer-legal"><a href="/#contact">Privacy Policy</a><a href="/#contact">Terms &amp; Conditions</a></div></div>
        </div>
      </footer>
    </main>
  );
}
