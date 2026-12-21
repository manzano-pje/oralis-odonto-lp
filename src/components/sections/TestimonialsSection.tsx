import React from 'react';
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
          title="Depoimentos"
          subtitle="Comentários sobre os tratamentos e a experiência na clínica."
        />

        <div className="testimonials__grid">
          {testimonialsData.map((item) => (
            <article key={item.id} className="testimonials__card">
              <div className="testimonials__author">
                <strong>{item.patientName}</strong>
                <span>• {item.procedure}</span>
              </div>

              <blockquote className="testimonials__quote">“{item.quote}”</blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
