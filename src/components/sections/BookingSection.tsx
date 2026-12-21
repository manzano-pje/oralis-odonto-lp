import React, { useState, useMemo } from 'react';
import { Calendar, Clock, Send, Check } from 'lucide-react';
import { clinicConfig, protocolsData } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { buildWhatsAppUrl } from '../../hooks/useWhatsAppLink';
import { getAvailableBookingDays } from '../../utils/bookingCalendar';
import './BookingSection.css';

export function BookingSection() {
  const { ref, isVisible } = useScrollReveal();

  const [selectedProcedure, setSelectedProcedure] = useState<string>(
    'Consulta de Avaliação Estética Completa'
  );
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(0);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [patientName, setPatientName] = useState<string>('');

  const bookingDays = useMemo(
    () => getAvailableBookingDays(clinicConfig.bookingSchedule),
    []
  );
  const selectedDay = bookingDays[selectedDayIdx] ?? bookingDays[0];
  const availableTimeSlots = selectedDay?.timeSlots ?? [];
  const selectedTimeForDay = availableTimeSlots.includes(selectedTime)
    ? selectedTime
    : availableTimeSlots[0] ?? '';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!patientName.trim() || !selectedTimeForDay) return;

    if (!selectedDay || !selectedDay.timeSlots.includes(selectedTimeForDay)) return;

    const message = `Olá! Gostaria de solicitar a confirmação do meu pré-agendamento na Oralis:

• *Paciente:* ${patientName.trim()}
• *Protocolo:* ${selectedProcedure}
• *Data Preferencial:* ${selectedDay.fullDate} (${selectedDay.dateStr})
• *Horário Preferencial:* ${selectedTimeForDay}
• *Origem:* Agendamento Digital

Por favor, confirmem a disponibilidade deste pré-agendamento.`;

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
                    aria-pressed={selectedDayIdx === idx}
                    className={`booking__chip ${
                      selectedDayIdx === idx ? 'booking__chip--active' : ''
                    }`}
                    onClick={() => {
                      setSelectedDayIdx(idx);
                      setSelectedTime(day.timeSlots[0] ?? '');
                    }}
                  >
                    <span>{day.dayName}</span>
                    <strong>{day.dateStr}</strong>
                  </button>
                ))}
              </div>
              {bookingDays.length === 0 && (
                <p className="booking__note">
                  Não há datas disponíveis para pré-agendamento no momento. Fale com a equipe pelo
                  WhatsApp.
                </p>
              )}
            </div>

            <div className="booking__field">
              <span className="booking__label">
                <Clock size={14} /> Horário Preferencial
              </span>
              <div className="booking__times-grid">
                {availableTimeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={selectedTimeForDay === slot}
                    className={`booking__chip ${
                      selectedTimeForDay === slot ? 'booking__chip--active' : ''
                    }`}
                    onClick={() => setSelectedTime(slot)}
                  >
                    {selectedTimeForDay === slot && <Check size={13} />}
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
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              disabled={!selectedTimeForDay || bookingDays.length === 0}
            >
              <Send size={16} />
              SOLICITAR CONFIRMAÇÃO DO PRÉ-AGENDAMENTO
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