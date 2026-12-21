import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../hooks/useWhatsAppLink';
import './FloatingScheduleButton.css';

export function FloatingScheduleButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      className="floating-cta"
      aria-label="Agende pelo WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle size={16} />
      <span>Agende pelo WhatsApp</span>
    </a>
  );
}
