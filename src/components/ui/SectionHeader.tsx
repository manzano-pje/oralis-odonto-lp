import React from 'react';
import './SectionHeader.css';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export function SectionHeader({ eyebrow, title, subtitle, light = false }: SectionHeaderProps) {
  return (
    <div className={`section-header ${light ? 'section-header--light' : ''}`}>
      <span className="section-header__eyebrow">{eyebrow}</span>
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </div>
  );
}
