import React, { useState, useRef } from 'react';
import { Clock, ShieldCheck, ChevronDown, ArrowUpRight } from 'lucide-react';
import { protocolsData, secondaryTreatments, ProtocolItem } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import './ProtocolsSection.css';

export function ProtocolsSection() {
  const { ref, isVisible } = useScrollReveal();
  // Inicia com o primeiro protocolo aberto ('lentes')
  const [activeId, setActiveId] = useState<string | null>(protocolsData[0]?.id || null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const activeProtocol =
    protocolsData.find((p) => p.id === activeId) || protocolsData[0];

  const handleSelectProtocol = (id: string) => {
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      // No mobile: permite recolher se clicar no mesmo, ou abre o novo
      const nextId = activeId === id ? null : id;
      setActiveId(nextId);

      // Garante que o cabeçalho do item clicado fique visível abaixo do Header fixo
      if (nextId) {
        setTimeout(() => {
          const el = itemRefs.current[nextId];
          if (el) {
            const headerOffset = 80; // Altura do seu Header fixo
            const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }, 60);
      }
    } else {
      // No desktop: sempre mantém uma aba selecionada
      setActiveId(id);
    }
  };

  // Subcomponente reutilizável para o conteúdo visual do protocolo
  const renderProtocolDetail = (protocol: ProtocolItem) => (
    <div className="protocols__detail-card">
      <div className="protocols__image-wrapper">
        <img
          src={protocol.imageUrl}
          alt={protocol.name}
          className="protocols__image"
          loading="lazy"
        />
        <span className="protocols__clinical-note">{protocol.clinicalNote}</span>
      </div>

      <div className="protocols__detail-body">
        <p className="protocols__summary">{protocol.summary}</p>

        <div className="protocols__meta-grid">
          <div className="protocols__meta-item">
            <Clock size={16} className="protocols__meta-icon" />
            <div>
              <span className="protocols__meta-label">Tempo Estimado</span>
              <strong className="protocols__meta-value">{protocol.duration}</strong>
            </div>
          </div>

          <div className="protocols__meta-item">
            <ShieldCheck size={16} className="protocols__meta-icon" />
            <div>
              <span className="protocols__meta-label">Recuperação</span>
              <strong className="protocols__meta-value">{protocol.recovery}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="protocolos"
      ref={ref}
      className={`protocols reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          eyebrow="PROTOCOLOS DE ALTA PRECISÃO"
          title="Tecnologia e Estética Minimamente Invasiva"
          subtitle="Cada tratamento é planejado digitalmente em 3D para respeitar a arquitetura facial e entregar previsibilidade clínica."
        />

        <div className="protocols__layout">
          {/* COLUNA DE NAVEGAÇÃO (Desktop: Tabs | Mobile: Accordion) */}
          <div className="protocols__list" role="tablist">
            {protocolsData.map((protocol) => {
              const isOpen = activeId === protocol.id;

              return (
                <div
                  key={protocol.id}
                  ref={(el) => {
                    itemRefs.current[protocol.id] = el;
                  }}
                  className={`protocols__item ${isOpen ? 'protocols__item--active' : ''}`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isOpen}
                    aria-expanded={isOpen}
                    className="protocols__trigger"
                    onClick={() => handleSelectProtocol(protocol.id)}
                  >
                    <div className="protocols__trigger-header">
                      <span className="protocols__num">{protocol.num}</span>
                      <div className="protocols__trigger-titles">
                        <h3 className="protocols__name">{protocol.name}</h3>
                        <p className="protocols__short-desc">{protocol.description}</p>
                      </div>
                    </div>

                    {/* Ícone indicador: Seta lateral no Desktop, Chevron rotativo no Mobile */}
                    <span className="protocols__indicator">
                      <ChevronDown size={20} className="protocols__chevron-mobile" />
                      <ArrowUpRight size={18} className="protocols__arrow-desktop" />
                    </span>
                  </button>

                  {/* CONTEÚDO EXPANSÍVEL EXCLUSIVO PARA MOBILE (≤ 768px) */}
                  {isOpen && (
                    <div className="protocols__mobile-drawer">
                      {renderProtocolDetail(protocol)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* PAINEL LATERAL EXCLUSIVO PARA DESKTOP (> 768px) */}
          <div className="protocols__desktop-stage">
            {activeProtocol && renderProtocolDetail(activeProtocol)}
          </div>
        </div>

        {/* CARDS COMPLEMENTARES (Grid 4 colunas no Desktop -> 1 ou 2 no Mobile) */}
        <div className="protocols__secondary">
          <h4 className="protocols__secondary-title">Tratamentos Complementares</h4>
          <div className="protocols__secondary-grid">
            {secondaryTreatments.map((item) => (
              <div key={item.id} className="protocols__secondary-card">
                <h5>{item.name}</h5>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}