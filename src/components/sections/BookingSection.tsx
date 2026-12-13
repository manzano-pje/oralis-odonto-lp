import React, { useState, useMemo } from 'react';
import { Calendar, Clock, Send, Check } from 'lucide-react';
import { protocolsData } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { buildWhatsAppUrl } from '../../hooks/useWhatsAppLink';
import './BookingSection.css';

interface BookingDay {
  dayName: string;
  dateStr: string;
  fullDate: string;
}

const timeSlots = ['09:00', '10:30', '11:30', '14:00', '15:30', '17:00'];

export function BookingSection() {
  const { ref, isVisible } = useScrollReveal();

  const [selectedProcedure, setSelectedProcedure] = useState<string>(
    'Consulta de Avaliação Estética Completa'
  );
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(0);
  const [selectedTime, setSelectedTime] = useState<string>('10:30');
  const [patientName, setPatientName] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');

  const bookingDays = useMemo<BookingDay[]>(() => {
    const days: BookingDay[] = [];
    const current = new Date();
    // Inicia sempre a partir do próximo dia para evitar seleção de horários já passados hoje
    current.setDate(current.getDate() + 1);

    while (days.length < 5) {
      const dow = current.getDay();
      if (dow !== 0 && dow !== 6) {
        const dayName = current
          .toLocaleDateString('pt-BR', { weekday: 'short' })
          .replace('.', '');
        const dateStr = current.toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
        });
        const fullDate = current.toLocaleDateString('pt-BR', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
        });

        days.push({
          dayName: dayName.charAt(0).toUpperCase() + dayName.slice(1),
          dateStr,
          fullDate,
        });
      }
      current.setDate(current.getDate() + 1);
    }

    return days;
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!patientName.trim() || !selectedTime) return;

    const day = bookingDays[selectedDayIdx] ?? bookingDays[0];
    if (!day) return;

    const message = `Olá! Gostaria de confirmar uma pré-reserva de avaliação na Oralis:

• *Paciente:* ${patientName.trim()}
• *Protocolo:* ${selectedProcedure}
• *Data Preferencial:* ${day.fullDate} (${day.dateStr})
• *Janela de Horário:* ${selectedTime}
• *WhatsApp:* ${patientPhone.trim() || 'Não informado'}
• *Origem:* Instagram / Agendamento Digital

Este horário está disponível na agenda?`;

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="agendamento"
      ref={ref}
      className={`booking reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          eyebrow="CONCIERGE VIRTUAL"
          title="Pré-Agende sua Consulta"
          subtitle="Selecione o protocolo, o dia e o horário de sua preferência para solicitar confirmação imediata com nossa equipe."
          light
        />

        <div className="booking__panel">
          <form onSubmit={handleSubmit} className="booking__form">
            <div className="booking__field">
              <label htmlFor="procedure-select" className="booking__label">
                Protocolo de Interesse
              </label>
              <select
                id="procedure-select"
                className="booking__select"
                value={selectedProcedure}
                onChange={(e) => setSelectedProcedure(e.target.value)}
              >
                <option value="Consulta de Avaliação Estética Completa">
                  Consulta de Avaliação Estética Completa
                </option>
                {protocolsData.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="booking__field">
              <span className="booking__label">
                <Calendar size={14} /> Selecione o Dia Preferencial
              </span>
              <div className="booking__days-grid">
                {bookingDays.map((day, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`booking__chip ${
                      selectedDayIdx === idx ? 'booking__chip--active' : ''
                    }`}
                    onClick={() => setSelectedDayIdx(idx)}
                  >
                    <span>{day.dayName}</span>
                    <strong>{day.dateStr}</strong>
                  </button>
                ))}
              </div>
            </div>

            <div className="booking__field">
              <span className="booking__label">
                <Clock size={14} /> Janela de Horário
              </span>
              <div className="booking__times-grid">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`booking__chip ${
                      selectedTime === slot ? 'booking__chip--active' : ''
                    }`}
                    onClick={() => setSelectedTime(slot)}
                  >
                    {selectedTime === slot && <Check size={13} />}
                    <strong>{slot}</strong>
                  </button>
                ))}
              </div>
            </div>

            <div className="booking__inputs">
              <div className="booking__field">
                <label htmlFor="patient-name" className="booking__label">
                  Seu Nome
                </label>
                <input
                  id="patient-name"
                  type="text"
                  placeholder="Nome completo"
                  className="booking__input"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  required
                />
              </div>

              <div className="booking__field">
                <label htmlFor="patient-whatsapp" className="booking__label">
                  Seu WhatsApp
                </label>
                <input
                  id="patient-whatsapp"
                  type="tel"
                  placeholder="(11) 99999-9999"
                  className="booking__input"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <Button type="submit" variant="primary" fullWidth>
              <Send size={16} />
              SOLICITAR PRÉ-RESERVA VIA WHATSAPP
            </Button>

            <p className="booking__note">
              *Os horários acima indicam janelas de atendimento e estão sujeitos à confirmação
              imediata pela equipe via WhatsApp.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}