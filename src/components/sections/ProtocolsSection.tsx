import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { protocolsData, secondaryTreatments } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import './ProtocolsSection.css';

export function ProtocolsSection() {
  const { ref, isVisible } = useScrollReveal();
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const activeProtocol = protocolsData[activeIdx];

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
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`protocols__item ${isSelected ? 'protocols__item--active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span className="protocols__item-num">{item.num}</span>
                  <div className="protocols__item-body">
                    <h3 className="protocols__item-name">{item.name}</h3>
                    <p className="protocols__item-desc">{item.description}</p>
                    {isSelected && (
                      <span className="protocols__item-link">
                        Ver resultado ao lado <ArrowRight size={13} />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="protocols__panel">
            <div key={activeProtocol.id} className="protocols__card animate-panel">
              <div className="protocols__image-wrap">
                <img
                  src={activeProtocol.imageUrl}
                  alt={`Antes e Depois — ${activeProtocol.name}`}
                  className="protocols__image"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="protocols__secondary">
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
    </section>
  );
}