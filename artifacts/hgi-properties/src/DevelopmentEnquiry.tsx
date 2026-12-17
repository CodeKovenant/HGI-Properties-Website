import type { FormEventHandler } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export const HGI_INFO_EMAIL = 'info@hgiproperties.co.ke';
export const HGI_PHONE_NUMBERS = ['+254 140 333 666', '+254 140 666 888'];
export const HGI_OFFICE_ADDRESS = 'Gatundu Crescent, Kileleshwa, Nairobi';

export function sendEnquiryByEmail(form: HTMLFormElement, project: string) {
  const body = Array.from(new FormData(form).entries())
    .map(([name, value]) => `${name}: ${value}`)
    .join('\n');
  const subject = `Enquiry about ${project}`;
  window.location.href = `mailto:${HGI_INFO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

type DevelopmentEnquiryProps = {
  id: string;
  description: string;
  options: string[];
  selectedOption: string;
  onOptionChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  message: string;
  onChange: () => void;
};

export default function DevelopmentEnquiry({
  id,
  description,
  options,
  selectedOption,
  onOptionChange,
  onSubmit,
  message,
  onChange,
}: DevelopmentEnquiryProps) {
  const fieldPrefix = id + '-';
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HGI_OFFICE_ADDRESS)}`;
  const today = new Date();
  const minimumViewingDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <section className="development-enquiry" id={id}>
      <div className="container development-enquiry-grid">
        <div className="development-enquiry-copy">
          <p className="section-label">Get in touch</p>
          <h2>Schedule a<br /><span>Private Viewing</span></h2>
          <p>{description}</p>
          <a href={'mailto:' + HGI_INFO_EMAIL}><Mail size={17} aria-hidden="true" />{HGI_INFO_EMAIL}</a>
          {HGI_PHONE_NUMBERS.map((phone) => <a key={phone} href={'tel:' + phone.replace(/[^\d+]/g, '')}><Phone size={17} aria-hidden="true" />{phone}</a>)}
          <a href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={17} aria-hidden="true" />{HGI_OFFICE_ADDRESS}</a>
        </div>
        <form className="development-enquiry-form" onSubmit={onSubmit} onChange={onChange}>
          <div className="development-enquiry-fields">
            <label htmlFor={fieldPrefix + 'name'}>Full name<input id={fieldPrefix + 'name'} name="name" autoComplete="name" required minLength={2} /></label>
            <label htmlFor={fieldPrefix + 'email'}>Email<input id={fieldPrefix + 'email'} name="email" type="email" autoComplete="email" required /></label>
            <label className="full-width" htmlFor={fieldPrefix + 'phone'}>Phone number<input id={fieldPrefix + 'phone'} name="phone" type="tel" autoComplete="tel" required minLength={7} /></label>
            <label className="full-width" htmlFor={fieldPrefix + 'option'}>Interested unit
              <select id={fieldPrefix + 'option'} name="unit" value={selectedOption} onChange={(event) => onOptionChange(event.target.value)} required>
                <option value="" disabled>Select Unit Type</option>
                {options.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
            <label htmlFor={fieldPrefix + 'viewing-date'}>Preferred viewing date<input id={fieldPrefix + 'viewing-date'} name="viewing date" type="date" min={minimumViewingDate} required /></label>
            <label htmlFor={fieldPrefix + 'viewing-time'}>Preferred time
              <select id={fieldPrefix + 'viewing-time'} name="viewing time" required defaultValue="">
                <option value="" disabled>Select a time</option>
                <option>Morning (9:00 AM–12:00 PM)</option>
                <option>Afternoon (12:00 PM–4:00 PM)</option>
              </select>
            </label>
            <label className="full-width" htmlFor={fieldPrefix + 'message'}>Message / request documents<textarea id={fieldPrefix + 'message'} name="message" rows={3} /></label>
          </div>
          <button type="submit">Send inquiry</button>
          {message && <p className="development-enquiry-message" role="status" aria-live="polite">{message}</p>}
        </form>
      </div>
    </section>
  );
}
