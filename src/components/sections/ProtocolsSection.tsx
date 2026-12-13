import React, { useState } from 'react';
import { Sparkles, ArrowRight, ChevronDown } from 'lucide-react';
import { protocolsData, secondaryTreatments } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import './ProtocolsSection.css';

export function ProtocolsSection() {
  const { ref, isVisible } = useScrollReveal();
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const activeProtocol = protocolsData[activeIdx] ?? protocolsData[0];

  const handleSelect = (idx: number) => {
    const isAccordionMode = window.innerWidth <= 768;
    if (isAccordionMode) {
      setActiveIdx((prev) => (prev === idx ? -1 : idx));
    } else {
      setActiveIdx(idx);
    }
  };

  return (
    <section
      id="protocolos"
      ref={ref}
      className={`protocols reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          eyebrow="PROTOCOLOS DE ALTA PRECISÃO"
          title="Soluções Exclusivas para o Seu Sorriso"
          subtitle="Selecione cada protocolo para visualizar a documentação clínica comparativa."
        />

        <div className="protocols__grid">
          <div className="protocols__list" role="tablist" aria-label="Protocolos Clínicos">
            {protocolsData.map((item, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <div key={item.id} className="protocols__accordion-item">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-expanded={isSelected}
                    className={`protocols__item ${isSelected ? 'protocols__item--active' : ''}`}
                    onClick={() => handleSelect(idx)}
                  >
                    <span className="protocols__item-num">{item.num}</span>
                    <div className="protocols__item-body">
                      <div className="protocols__item-header">
                        <h3 className="protocols__item-name">{item.name}</h3>
                        <ChevronDown
                          size={18}
                          className={`protocols__item-chevron ${
                            isSelected ? 'protocols__item-chevron--open' : ''
                          }`}
                        />
                      </div>
                      <p className="protocols__item-desc">{item.description}</p>
                      {isSelected && (
                        <span className="protocols__item-link">
                          Ver resultado ao lado <ArrowRight size={13} />
                        </span>
                      )}
                    </div>
                  </button>

                  {/* Gaveta Sanfona (Exibida APENAS em ≤ 768px) */}
                  {isSelected && (
                    <div className="protocols__mobile-panel">
                      <div className="protocols__card animate-panel">
                        <div className="protocols__image-wrap">
                          <img
                            src={item.imageUrl}
                            alt={`Antes e Depois — ${item.name}`}
                            className="protocols__image"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Palco Lateral (Exibido APENAS em > 768px) */}
          <div className="protocols__panel">
            <div key={activeProtocol.id} className="protocols__card animate-panel">
              <div className="protocols__image-wrap">
                <img
                  src={activeProtocol.imageUrl}
                  alt={`Antes e Depois — ${activeProtocol.name}`}
                  className="protocols__image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tratamentos Complementares com Cabeçalho e Grid Padronizado */}
        <div className="protocols__secondary">
          <div className="protocols__secondary-header">
            <span className="protocols__secondary-eyebrow">CUIDADOS INTEGRADOS</span>
            <h3 className="protocols__secondary-heading">Tratamentos Complementares</h3>
          </div>

          <div className="protocols__secondary-grid">
            {secondaryTreatments.map((item) => (
              <div key={item.id} className="protocols__sec-card">
                <div className="protocols__sec-icon">
                  <Sparkles size={16} />
                </div>
                <h4 className="protocols__sec-title">{item.name}</h4>
                <p className="protocols__sec-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}