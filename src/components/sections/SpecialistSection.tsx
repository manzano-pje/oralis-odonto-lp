import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import { specialistData } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './SpecialistSection.css';

export function SpecialistSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="especialista"
      ref={ref}
      className={`specialist reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="specialist__grid">
          <div className="specialist__visual">
            <div className="specialist__frame">
              <img
                src={specialistData.imageUrl}
                alt={specialistData.name}
                className="specialist__img"
              />
            </div>
          </div>

          <div className="specialist__content">
            <span className="specialist__eyebrow">{specialistData.eyebrow}</span>
            <h2 className="specialist__name">{specialistData.name}</h2>
            <p className="specialist__cro">{specialistData.cro}</p>
            <p className="specialist__bio">{specialistData.bio}</p>

            <div className="specialist__credentials">
              <div className="specialist__cred">
                <GraduationCap size={19} />
                <div>
                  <strong>{specialistData.role}</strong>
                  <span>{specialistData.institution}</span>
                </div>
              </div>
              <div className="specialist__cred">
                <Award size={19} />
                <div>
                  <strong>{specialistData.stats}</strong>
                  <span>Reabilitação estética minimamente invasiva</span>
                </div>
              </div>
            </div>

            <blockquote className="specialist__quote">
              <p>{specialistData.quote}</p>
              <cite className="specialist__signature">{specialistData.signature}</cite>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
