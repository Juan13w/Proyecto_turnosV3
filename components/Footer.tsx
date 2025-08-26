import React from 'react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logos">
          <img 
            src="/images/logo1.png" 
            alt="Logo 1" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo2.png" 
            alt="Logo 2" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo3.png" 
            alt="Logo 3" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo4.png" 
            alt="Logo 4" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo5.png" 
            alt="Logo 5" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo6.png" 
            alt="Logo 6" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo7.png" 
            alt="Logo 7" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo8.png" 
            alt="Logo 8" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo9.png" 
            alt="Logo 9" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo10.png" 
            alt="Logo 10" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo11.png" 
            alt="Logo 11" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo12.png" 
            alt="Logo 12" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo13.png" 
            alt="Logo 13" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo14.png" 
            alt="Logo 14" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <img 
            src="/images/logo15.png" 
            alt="Logo 15" 
            className="footer-logo"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
        <div className="footer-text">
          <p> {new Date().getFullYear()} Gestión de Turnos. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};