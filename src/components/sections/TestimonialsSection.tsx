import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { testimonialsData } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import './TestimonialsSection.css';

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="depoimentos"
      ref={ref}
      className={`testimonials reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          eyebrow="DEPOIMENTOS"
          title="O que dizem quem já transformou o sorriso conosco"
          subtitle="Relatos reais de pacientes atendidos em nossos protocolos de reabilitação estética."
        />

        <div className="testimonials__grid">
          {testimonialsData.map((item) => (
            <article key={item.id} className="testimonials__card">
              <div className="testimonials__stars" aria-label="5 de 5 estrelas">
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={15}
                    fill="var(--color-brand-accent)"
                    color="var(--color-brand-accent)"
                  />
                ))}
              </div>

              <div className="testimonials__author">
                <strong>{item.patientName}</strong>
                <span>• {item.procedure}</span>
              </div>

              <blockquote className="testimonials__quote">“{item.quote}”</blockquote>

              <div className="testimonials__verified">
                <CheckCircle2 size={14} />
                <span>Avaliação Verificada • Google</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
