import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { heroData } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Button } from '../ui/Button';
import './HeroSection.css';

export function HeroSection() {
  const { ref, isVisible } = useScrollReveal();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      ref={ref}
      className={`hero reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="hero__grid">
          
          <div className="hero__content">
            <span className="hero__eyebrow">{heroData.badge}</span>
            <h1 className="hero__title">{heroData.title}</h1>
            <p className="hero__subtitle">{heroData.subtitle}</p>

            <div className="hero__actions">
              <Button variant="primary" onClick={() => scrollToSection('agendamento')}>
                <Calendar size={17} />
                {heroData.primaryCta}
              </Button>
              <Button variant="secondary" onClick={() => scrollToSection('protocolos')}>
                {heroData.secondaryCta}
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__image-frame">
              <img
                src={heroData.imageUrl}
                alt={heroData.imageAlt}
                className="hero__image"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
