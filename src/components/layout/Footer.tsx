import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram } from 'lucide-react';
import { clinicConfig } from '../../data/clinicData';
import { formatClinicHours } from '../../utils/bookingCalendar';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand-col">
            <img
              src={clinicConfig.logofooterUrl}
              alt={clinicConfig.logoAlt}
              className="site-footer__logo-img"
            />
            <p className="site-footer__desc">
              Reabilitação oral e odontologia estética de alta precisão. Planejamento digital 3D e
              atendimento individualizado.
            </p>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Contato</h3>
            <ul className="site-footer__list">
              <li className="site-footer__item">
                <Phone size={15} />
                <a className="site-footer__link" href={`tel:+${clinicConfig.whatsappNumber}`}>
                  {clinicConfig.phoneDisplay}
                </a>
              </li>
              <li className="site-footer__item">
                <Mail size={15} />
                <a className="site-footer__link" href={`mailto:${clinicConfig.email}`}>
                  {clinicConfig.email}
                </a>
              </li>
              <li className="site-footer__item">
                <Instagram size={15} />
                <a
                  className="site-footer__link"
                  href={clinicConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {clinicConfig.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Endereço & Horários</h3>
            <ul className="site-footer__list">
              <li className="site-footer__item">
                <MapPin size={15} />
                <a
                  className="site-footer__link"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    clinicConfig.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {clinicConfig.address} · Como chegar
                </a>
              </li>
              <li className="site-footer__item">
                <Clock size={15} />
                <span>{formatClinicHours(clinicConfig.bookingSchedule)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            © {new Date().getFullYear()} {clinicConfig.brandName} Odontologia Estética. Todos os
            direitos reservados.
          </span>
          <span>Responsável Técnica: {clinicConfig.technicalDirector}</span>
        </div>
      </div>
    </footer>
  );
}
