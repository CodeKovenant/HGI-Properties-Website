import type { FormEventHandler } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

type DevelopmentEnquiryProps = {
  id: string;
  description: string;
  email: string;
  phone: string;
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
  email,
  phone,
  options,
  selectedOption,
  onOptionChange,
  onSubmit,
  message,
  onChange,
}: DevelopmentEnquiryProps) {
  const fieldPrefix = id + '-';

  return (
    <section className="development-enquiry" id={id}>
      <div className="container development-enquiry-grid">
        <div className="development-enquiry-copy">
          <p className="section-label">Get in touch</p>
          <h2>Schedule a<br /><span>Private Viewing</span></h2>
          <p>{description}</p>
          <a href={'mailto:' + email}><Mail size={17} aria-hidden="true" />{email}</a>
          <a href={'tel:' + phone.replace(/[^\d+]/g, '')}><Phone size={17} aria-hidden="true" />{phone}</a>
          <a href="https://www.google.com/maps/search/?api=1&query=Nairobi%2C+Kenya" target="_blank" rel="noreferrer"><MapPin size={17} aria-hidden="true" />Nairobi, Kenya</a>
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
            <label className="full-width" htmlFor={fieldPrefix + 'message'}>Message / request documents<textarea id={fieldPrefix + 'message'} name="message" rows={3} /></label>
          </div>
          <button type="submit">Send inquiry</button>
          {message && <p className="development-enquiry-message" role="status" aria-live="polite">{message}</p>}
        </form>
      </div>
    </section>
  );
}
