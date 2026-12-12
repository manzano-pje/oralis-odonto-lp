import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { clinicConfig } from '../../data/clinicData';
import './Header.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#inicio" className="site-header__brand" aria-label={clinicConfig.logoAlt}>
          <img
            src={clinicConfig.logofooterUrl}
            alt={clinicConfig.logoAlt}
            className="site-header__logo-img"
          />
        </a>

        <nav className={`site-header__nav ${menuOpen ? 'site-header__nav--open' : ''}`}>
          <a href="#inicio" onClick={handleNavClick}>Início</a>
          <a href="#protocolos" onClick={handleNavClick}>Protocolos</a>
          <a href="#especialista" onClick={handleNavClick}>Especialista</a>
          <a href="#depoimentos" onClick={handleNavClick}>Experiência</a>
          <a href="#agendamento" onClick={handleNavClick}>Agendamento</a>
        </nav>

        <div className="site-header__actions">
          <a href="#agendamento" className="site-header__cta">
            Agendar Consulta
          </a>
          <button
            type="button"
            className="site-header__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Abrir menu de navegação"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
