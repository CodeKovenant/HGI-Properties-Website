import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type DevelopmentPhoto = {
  image: string;
  alt: string;
};

type DevelopmentGalleryProps = {
  photos: DevelopmentPhoto[];
  label: string;
};

export default function DevelopmentGallery({ photos, label }: DevelopmentGalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  function scrollGallery(direction: number) {
    galleryRef.current?.scrollBy({ left: direction * 250, behavior: 'smooth' });
  }

  function closeLightbox() {
    setSelectedIndex(null);
  }

  useEffect(() => {
    if (selectedIndex === null) {
      openerRef.current?.focus();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') setSelectedIndex((index) => index === null ? null : (index + photos.length - 1) % photos.length);
      if (event.key === 'ArrowRight') setSelectedIndex((index) => index === null ? null : (index + 1) % photos.length);
      if (event.key === 'Tab') {
        const dialog = document.querySelector<HTMLElement>('.development-lightbox');
        const focusable = dialog?.querySelectorAll<HTMLElement>('button:not(:disabled)');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [photos.length, selectedIndex]);

  return (
    <>
      <section className="gallery-section" aria-label={label}>
        <div className="container gallery-row">
          <button className="gallery-arrow" type="button" onClick={() => scrollGallery(-1)} aria-label="Show previous photos"><ChevronLeft size={18} /></button>
          <div className="gallery-track" ref={galleryRef} tabIndex={0} aria-label={`${label}; scroll horizontally`}>
            {photos.map((photo, index) => (
              <button
                className="gallery-image"
                key={`${photo.alt}-${index}`}
                type="button"
                aria-haspopup="dialog"
                aria-label={`Enlarge photo ${index + 1}: ${photo.alt}`}
                onClick={(event) => {
                  openerRef.current = event.currentTarget;
                  setSelectedIndex(index);
                }}
              >
                <img src={photo.image} alt={photo.alt} loading={index ? 'lazy' : 'eager'} />
              </button>
            ))}
          </div>
          <button className="gallery-arrow" type="button" onClick={() => scrollGallery(1)} aria-label="Show next photos"><ChevronRight size={18} /></button>
        </div>
      </section>
      {selectedIndex !== null && (
        <div className="development-lightbox" role="dialog" aria-modal="true" aria-label="Enlarged development photo" onClick={(event) => {
          if (event.target === event.currentTarget) closeLightbox();
        }}>
          <button ref={closeButtonRef} className="development-lightbox-close" type="button" onClick={closeLightbox} aria-label="Close enlarged photo"><X size={22} /></button>
          <button className="development-lightbox-arrow previous" type="button" onClick={() => setSelectedIndex((selectedIndex + photos.length - 1) % photos.length)} aria-label="Show previous photo"><ChevronLeft size={24} /></button>
          <figure className="development-lightbox-content">
            <img src={photos[selectedIndex].image} alt={photos[selectedIndex].alt} />
            <figcaption>{photos[selectedIndex].alt}<span>{selectedIndex + 1} / {photos.length}</span></figcaption>
          </figure>
          <button className="development-lightbox-arrow next" type="button" onClick={() => setSelectedIndex((selectedIndex + 1) % photos.length)} aria-label="Show next photo"><ChevronRight size={24} /></button>
        </div>
      )}
    </>
  );
}
