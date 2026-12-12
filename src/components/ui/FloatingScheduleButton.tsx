import React from 'react';
import { Calendar } from 'lucide-react';
import './FloatingScheduleButton.css';

export function FloatingScheduleButton() {
  const handleScrollToBooking = () => {
    const el = document.getElementById('agendamento');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToBooking}
      className="floating-cta"
      aria-label="Agende seu Horário"
    >
      <Calendar size={16} />
      <span>Agende seu Horário</span>
    </button>
  );
}
