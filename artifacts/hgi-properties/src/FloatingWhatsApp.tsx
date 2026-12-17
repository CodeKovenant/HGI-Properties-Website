import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href="https://wa.me/254140333666"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with HGI Properties on WhatsApp"
    >
      <MessageCircle size={20} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
